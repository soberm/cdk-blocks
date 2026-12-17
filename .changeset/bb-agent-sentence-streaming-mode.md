---
'@aws-cdk-blocks/bb-agent': minor
---

Add `streamingMode: 'sentence'` to the Agent BB. In sentence mode the agent buffers incoming text deltas and publishes a chunk whenever the buffer ends a sentence (a `.`, `!`, or `?` followed by whitespace); any remaining text is flushed when the content block ends. The total text received by the client is identical to `'token'` and `'block'` modes. The new mode is a middle ground between `'token'` (many tiny Realtime messages) and `'block'` (one large message per model turn). The chunking logic lives in the exported `sentenceChunker` function so the same code runs in both the mock and AWS runtimes. The `'block'` default is unchanged.
