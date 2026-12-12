import assert from 'node:assert/strict'
import { test } from 'node:test'
import { wrapLetter } from '../src/components/valentine/letter'

const fit = (limit: number) => (s: string) => Array.from(new Intl.Segmenter().segment(s)).length <= limit

test('letter preserves intentional line breaks and avoids splitting words', () => {
  assert.deepEqual(wrapLetter('  Take my hand\n\nLove, Me  ', fit(10)), ['Take my', 'hand', '', 'Love, Me'])
})

test('letter keeps punctuation with the previous character', () => {
  assert.deepEqual(wrapLetter('晚安啦。', fit(3)), ['晚安', '啦。'])
  assert.deepEqual(wrapLetter('また会おうね！', fit(3)), ['また会', 'おう', 'ね！'])
})

test('letter wraps long runs without breaking emoji or accents', () => {
  assert.deepEqual(wrapLetter('abcdefghij', fit(4)), ['abcd', 'efgh', 'ij'])
  assert.deepEqual(wrapLetter('🍓🏳️‍🌈👩‍🚀e\u0301', fit(2)), ['🍓🏳️‍🌈', '👩‍🚀e\u0301'])
})
