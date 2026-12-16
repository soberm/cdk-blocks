// Copyright Amazon.com, Inc. or its affiliates. All Rights Reserved.
// SPDX-License-Identifier: Apache-2.0

import assert from 'node:assert/strict';
import { afterEach, describe, it } from 'node:test';
import {
	_resetSdkRegistry,
	getAllSdkIdentifiers,
	getSdkIdentifiers,
	registerSdkIdentifiers,
} from './sdk-registry.js';

afterEach(() => {
	_resetSdkRegistry();
});

describe('registerSdkIdentifiers / getSdkIdentifiers', () => {
	it('returns the identifiers that were registered', () => {
		registerSdkIdentifiers('app-users', { tableName: 'app-users' });
		assert.deepEqual(getSdkIdentifiers({ fullId: 'app-users' }), { tableName: 'app-users' });
	});

	it('returns an empty object for an unknown fullId', () => {
		assert.deepEqual(getSdkIdentifiers({ fullId: 'does-not-exist' }), {});
	});

	it('merges a second register into the existing entry rather than replacing it', () => {
		registerSdkIdentifiers('app-auth', { userPoolId: 'us-east-1_abc' });
		registerSdkIdentifiers('app-auth', { clientId: '123abc' });
		assert.deepEqual(getSdkIdentifiers({ fullId: 'app-auth' }), {
			userPoolId: 'us-east-1_abc',
			clientId: '123abc',
		});
	});

	it('a later register overwrites a conflicting key', () => {
		registerSdkIdentifiers('app-store', { tableName: 'original' });
		registerSdkIdentifiers('app-store', { tableName: 'updated' });
		assert.deepEqual(getSdkIdentifiers({ fullId: 'app-store' }), { tableName: 'updated' });
	});

	it('changing the returned object does not affect the registry', () => {
		registerSdkIdentifiers('app-users', { tableName: 'app-users' });
		const ids = getSdkIdentifiers({ fullId: 'app-users' });
		ids.tableName = 'something-else';
		assert.equal(getSdkIdentifiers({ fullId: 'app-users' }).tableName, 'app-users');
	});
});

describe('getAllSdkIdentifiers', () => {
	it('returns all registered entries', () => {
		registerSdkIdentifiers('app-users', { tableName: 'app-users' });
		registerSdkIdentifiers('app-uploads', { bucketName: 'app-uploads' });
		const all = getAllSdkIdentifiers();
		assert.deepEqual(all.get('app-users'), { tableName: 'app-users' });
		assert.deepEqual(all.get('app-uploads'), { bucketName: 'app-uploads' });
		assert.equal(all.size, 2);
	});

	it('returns an empty map when nothing is registered', () => {
		assert.equal(getAllSdkIdentifiers().size, 0);
	});

	it('changing a value in the returned map does not affect the registry', () => {
		registerSdkIdentifiers('app-store', { tableName: 'app-store' });
		const all = getAllSdkIdentifiers();
		const entry = all.get('app-store')!;
		entry.tableName = 'mutated';
		assert.equal(getSdkIdentifiers({ fullId: 'app-store' }).tableName, 'app-store');
		assert.equal(getAllSdkIdentifiers().get('app-store')!.tableName, 'app-store');
	});
});

describe('_resetSdkRegistry', () => {
	it('clears all entries from the registry', () => {
		registerSdkIdentifiers('app-users', { tableName: 'app-users' });
		_resetSdkRegistry();
		assert.deepEqual(getSdkIdentifiers({ fullId: 'app-users' }), {});
		assert.equal(getAllSdkIdentifiers().size, 0);
	});
});
