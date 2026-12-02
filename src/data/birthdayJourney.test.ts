import test from 'node:test';
import assert from 'node:assert/strict';
import {
  APPROVED_PALETTE,
  BIRTHDAY_PASSWORD,
  CAKE_WISH_BLESSED,
  CAKE_WISH_PROMPT,
  ENVELOPE_CAPTION,
  EXACT_BIRTHDAY_LETTER_PARAGRAPHS,
  FINAL_PAGE_MESSAGE,
  FUNNY_CAKE_MESSAGE,
  JOURNEY_PAGES,
  evaluateCubicBezier,
  getNextPage,
  getPageMeta,
  getPrevPage,
  isStrictlyBlueOrWhiteHex,
  parsePageFromSearch,
  splitFinalMessageForAnimation,
  validateBirthdayPassword,
} from './birthdayJourney';

test('letter preserves exact 7 paragraphs and exact opening/closing emojis', () => {
  assert.equal(EXACT_BIRTHDAY_LETTER_PARAGRAPHS.length, 7);
  assert.equal(EXACT_BIRTHDAY_LETTER_PARAGRAPHS[0], 'HAPPY BIRTHDAY DEARRRRR🩵');
  assert.ok(EXACT_BIRTHDAY_LETTER_PARAGRAPHS[1].includes('27 September ami "context ki"'));
  assert.ok(EXACT_BIRTHDAY_LETTER_PARAGRAPHS[1].includes('nai.mone o koros'));
  assert.ok(EXACT_BIRTHDAY_LETTER_PARAGRAPHS[2].includes('koren.tor samner'));
  assert.ok(EXACT_BIRTHDAY_LETTER_PARAGRAPHS[3].includes('value.I genuinely wish'));
  assert.ok(EXACT_BIRTHDAY_LETTER_PARAGRAPHS[3].includes('way.Ar hea birthday'));
  assert.ok(EXACT_BIRTHDAY_LETTER_PARAGRAPHS[3].includes('hehehehehe.ami jani tui hashtasos.'));
  assert.ok(EXACT_BIRTHDAY_LETTER_PARAGRAPHS[4].endsWith('khoj nis🥀'));
  assert.equal(
    EXACT_BIRTHDAY_LETTER_PARAGRAPHS[5],
    'May Allah bless you with endless happiness, peace and success. Keep shining!!!'
  );
  assert.equal(
    EXACT_BIRTHDAY_LETTER_PARAGRAPHS[6],
    'ONCE AGAIN HAPPY BIRTHDAY APARAJITAAAAAAAAA🩵'
  );
});

test('cake wish prompts, funny boy message, final page text, and envelope caption match exact required strings', () => {
  assert.equal(CAKE_WISH_PROMPT, 'Make a wish, Aparajita! 🩵');
  assert.equal(CAKE_WISH_BLESSED, 'May all your wishes come true! ♡');
  assert.equal(FUNNY_CAKE_MESSAGE, 'tor khete hobe na ami ekai khai😝');
  assert.equal(FINAL_PAGE_MESSAGE, 'I hope you like it 👀');
  assert.equal(ENVELOPE_CAPTION, 'A little something, just for you. ♡');
});

test('password validation accepts exact passcode 5122026 and rejects others', () => {
  assert.equal(BIRTHDAY_PASSWORD, '5122026');
  assert.equal(validateBirthdayPassword('5122026'), true);
  assert.equal(validateBirthdayPassword(' 5122026 '), true);
  assert.equal(validateBirthdayPassword('123456'), false);
  assert.equal(validateBirthdayPassword('5122025'), false);
  assert.equal(validateBirthdayPassword(''), false);
});

test('journey navigation transitions sequentially across all 9 pages without color or spider lily copy', () => {
  assert.equal(JOURNEY_PAGES.length, 9);
  assert.equal(getNextPage(1), 2);
  assert.equal(getNextPage(3), 4);
  assert.equal(getNextPage(4), 5);
  assert.equal(getNextPage(7), 8);
  assert.equal(getNextPage(8), 9);
  assert.equal(getNextPage(9), 9);
  assert.equal(getPrevPage(9), 8);
  assert.equal(getPrevPage(1), 1);
  assert.equal(getPageMeta(2).title, 'Secret Lock');
  assert.equal(getPageMeta(3).title, 'The Blossom');
  assert.equal(getPageMeta(4).title, 'Birthday Cake');
  assert.equal(getPageMeta(9).title, 'Final Surprise');
  for (const meta of JOURNEY_PAGES) {
    const lower = meta.title.toLowerCase();
    assert.equal(lower.includes('spider lily'), false);
    assert.equal(lower.includes('blue'), false);
    assert.equal(lower.includes('sky blue'), false);
  }
});

test('URL query parsing supports direct page selection across 9 pages and autostart', () => {
  assert.equal(parsePageFromSearch(''), 1);
  assert.equal(parsePageFromSearch('?page=2'), 2);
  assert.equal(parsePageFromSearch('?page=4'), 4);
  assert.equal(parsePageFromSearch('?page=7'), 7);
  assert.equal(parsePageFromSearch('?page=8'), 8);
  assert.equal(parsePageFromSearch('?page=9'), 9);
  assert.equal(parsePageFromSearch('?page=99'), 1);
  assert.equal(parsePageFromSearch('?autostart=1'), 2);
});

test('cubic Bezier flight evaluation interpolates endpoints cleanly', () => {
  const p0 = { x: 0, y: 100 };
  const p1 = { x: 100, y: 0 };
  const p2 = { x: 200, y: 200 };
  const p3 = { x: 300, y: 100 };
  const start = evaluateCubicBezier(p0, p1, p2, p3, 0);
  const end = evaluateCubicBezier(p0, p1, p2, p3, 1);
  assert.equal(start.x, 0);
  assert.equal(start.y, 100);
  assert.equal(end.x, 300);
  assert.equal(end.y, 100);
});

test('approved color palette strictly contains only sky blue, blue, and white', () => {
  for (const [name, hex] of Object.entries(APPROVED_PALETTE)) {
    assert.equal(
      isStrictlyBlueOrWhiteHex(hex),
      true,
      `Palette token ${name} (${hex}) must be pure white or blue/sky-blue`
    );
  }
});

test('splitFinalMessageForAnimation preserves exact text words, letter sequence, and intact emoji', () => {
  const segmented = splitFinalMessageForAnimation(FINAL_PAGE_MESSAGE);
  assert.equal(segmented.emoji, '👀');
  assert.deepEqual(
    segmented.words.map((w) => w.word),
    ['I', 'hope', 'you', 'like', 'it']
  );

  const flatIndices = segmented.words.flatMap((w) => w.letters.map((l) => l.index));
  assert.equal(flatIndices.length, 14);
  assert.deepEqual(flatIndices, Array.from({ length: 14 }, (_, i) => i));

  const reconstructed = `${segmented.words.map((w) => w.letters.map((l) => l.char).join('')).join(' ')} ${segmented.emoji}`;
  assert.equal(reconstructed, FINAL_PAGE_MESSAGE);
});
