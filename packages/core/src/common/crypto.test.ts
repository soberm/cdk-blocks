// Copyright Amazon.com, Inc. or its affiliates. All Rights Reserved.
// SPDX-License-Identifier: Apache-2.0

import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { constantTimeEquals } from './crypto.js';

describe('constantTimeEquals', () => {
	it('returns true for two equal ASCII strings', () => {
		assert.equal(constantTimeEquals('hello', 'hello'), true);
	});

	it('returns true for two empty strings', () => {
		assert.equal(constantTimeEquals('', ''), true);
	});

	it('returns false for same-length strings that differ in one character', () => {
		assert.equal(constantTimeEquals('hello', 'hellx'), false);
	});

	it('returns false for strings of different lengths without throwing', () => {
		assert.equal(constantTimeEquals('short', 'longer'), false);
		assert.equal(constantTimeEquals('longer', 'short'), false);
		assert.equal(constantTimeEquals('', 'x'), false);
		assert.equal(constantTimeEquals('x', ''), false);
	});

	it('returns false for strings with the same character count but different UTF-8 byte length without throwing', () => {
		// 'é' is two UTF-8 bytes; 'e' is one — same character count, different byte lengths
		assert.equal(constantTimeEquals('é', 'e'), false);
	});

	it('returns true for equal non-ASCII strings', () => {
		assert.equal(constantTimeEquals('héllo', 'héllo'), true);
		assert.equal(constantTimeEquals('日本語', '日本語'), true);
	});
});
