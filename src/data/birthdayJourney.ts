export type JourneyPageId = 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9;

export interface JourneyPageMeta {
  id: JourneyPageId;
  title: string;
}

export const JOURNEY_PAGES: readonly JourneyPageMeta[] = [
  { id: 1, title: "Aparajita's Birthday" },
  { id: 2, title: 'Secret Lock' },
  { id: 3, title: 'The Blossom' },
  { id: 4, title: 'Birthday Cake' },
  { id: 5, title: 'Cocoon Opening' },
  { id: 6, title: 'Butterfly Journey' },
  { id: 7, title: 'Envelope' },
  { id: 8, title: 'Birthday Letter' },
  { id: 9, title: 'Final Surprise' },
] as const;

export const BIRTHDAY_PASSWORD = '5122026';
export const PASSWORD_INSTRUCTION = 'A little secret awaits you... ♡';
export const PASSWORD_ERROR_MESSAGE = 'Oops! Try again ♡';
export const CAKE_WISH_PROMPT = 'Make a wish, Aparajita! 🩵';
export const CAKE_WISH_BLESSED = 'May all your wishes come true! ♡';
export const FUNNY_CAKE_MESSAGE = 'tor khete hobe na ami ekai khai😝';
export const FINAL_PAGE_MESSAGE = 'I hope you like it 👀';

/**
 * Validates user-entered password against the exact birthday passcode (5122026).
 */
export function validateBirthdayPassword(input: string): boolean {
  return input.trim() === BIRTHDAY_PASSWORD;
}

/**
 * Exact personal birthday letter for Aparajita (Apo).
 * Every word, spelling, spacing, capitalization, punctuation, paragraph break,
 * and emoji is preserved verbatim as provided.
 */
export const EXACT_BIRTHDAY_LETTER_PARAGRAPHS: readonly string[] = [
  'HAPPY BIRTHDAY DEARRRRR🩵',
  'Kire kemon achos shoytan huh? Tor dekhi kono khoj khobor nai.mone o koros na amare. 27 September ami "context ki" eta diya shuru korsilam mone pore? Ami jani tui vuila gesos shoytan. Tore kichudin dhore jalano off korsi but tension koris na samne aro jalabo. Jalaite jalaite ekdom pagol banay felbo hehehehe',
  'BTW jokes apart, ajker din ta tor jonno onek special. I hope ajker din ta tor onek onek valo katbe. Allah jeno tor shob iccha puron koren.tor samner pothchola jeno aro shohaj kore den. Allah jeno toke aro hidayet dan koren and shob shomoy bhalo rakhen.',
  "Dekhte dekhte amader porichoy tao koto dur chole ashlo. Majhe majhe bhable obak lage ekta chotto conversation theke koto shundor ekta bondhutto hoye gelo. Hoyto protidin kotha hoy na but that doesn't mean the memories have lost their value.I genuinely wish tor life e onek shundor shundor moment ashuk. Tui jeno nijer shopnogulo puron korte paros nijer pochonder jaygay pouchate paros. Jibone joto challenge e ashuk na keno nijer upor confidence rakhbi. And never forget that you deserve all the happiness and good things coming your way.Ar hea birthday bole beshi emotional hoye jais na. Eto praise moteo tor jonno na ajke special day bole concession dilam hehehehehe.ami jani tui hashtasos.",
  'Nijer kheyal rakhbi, thikmoto khawadawa korbi and majhe majhe ei hotobhaga manush tar khoj nis🥀',
  'May Allah bless you with endless happiness, peace and success. Keep shining!!!',
  'ONCE AGAIN HAPPY BIRTHDAY APARAJITAAAAAAAAA🩵',
] as const;

export const ENVELOPE_CAPTION = 'A little something, just for you. ♡';
export const PAGE_4_CAPTION = ENVELOPE_CAPTION;

export const APPROVED_PALETTE = {
  white: '#FFFFFF',
  skyMist: '#F4FAFF',
  skyPale: '#E3F2FD',
  skySoft: '#BAE6FD',
  skyMedium: '#7DD3FC',
  skyVibrant: '#38BDF8',
  blueCerulean: '#2B7BBB',
  blueMedium: '#2563EB',
  blueRoyal: '#15539E',
  blueDeep: '#0B346B',
} as const;

export const CAT_BLACK_PALETTE = {
  furPrimary: '#0D1017',
  furShadow: '#1A202C',
} as const;

export function parsePageFromSearch(search: string): JourneyPageId {
  const params = new URLSearchParams(search);
  const raw = Number(params.get('page'));
  if (raw >= 1 && raw <= 9 && Number.isInteger(raw)) {
    return raw as JourneyPageId;
  }
  if (params.get('autostart') === '1') {
    return 2;
  }
  return 1;
}

export function getNextPage(current: JourneyPageId): JourneyPageId {
  return current < 9 ? ((current + 1) as JourneyPageId) : 9;
}

export function getPrevPage(current: JourneyPageId): JourneyPageId {
  return current > 1 ? ((current - 1) as JourneyPageId) : 1;
}

export function getPageMeta(id: JourneyPageId): JourneyPageMeta {
  const found = JOURNEY_PAGES.find((p) => p.id === id);
  return found ?? JOURNEY_PAGES[0];
}

/**
 * Validates that every hex color in a palette map belongs exclusively to
 * pure white (#FFFFFF) or shades of sky blue / blue (B > R and B >= G).
 */
export function isStrictlyBlueOrWhiteHex(hex: string): boolean {
  const clean = hex.replace('#', '').trim();
  if (clean.length !== 6) return false;
  const r = parseInt(clean.slice(0, 2), 16);
  const g = parseInt(clean.slice(2, 4), 16);
  const b = parseInt(clean.slice(4, 6), 16);
  if (Number.isNaN(r) || Number.isNaN(g) || Number.isNaN(b)) return false;
  if (r === 255 && g === 255 && b === 255) return true;
  return b > r && b >= g;
}

/**
 * Computes a point (x, y) and tangent angle (degrees) along a cubic Bezier curve
 * for realistic curved butterfly flight with smooth banking.
 */
export interface BezierPoint {
  x: number;
  y: number;
  angleDeg: number;
}

export interface Point2D {
  x: number;
  y: number;
}

export function evaluateCubicBezier(
  p0: Point2D,
  p1: Point2D,
  p2: Point2D,
  p3: Point2D,
  t: number
): BezierPoint {
  const u = 1 - t;
  const tt = t * t;
  const uu = u * u;
  const uuu = uu * u;
  const ttt = tt * t;

  const x = uuu * p0.x + 3 * uu * t * p1.x + 3 * u * tt * p2.x + ttt * p3.x;
  const y = uuu * p0.y + 3 * uu * t * p1.y + 3 * u * tt * p2.y + ttt * p3.y;

  // Derivative for velocity tangent vector
  const dx =
    3 * uu * (p1.x - p0.x) +
    6 * u * t * (p2.x - p1.x) +
    3 * tt * (p3.x - p2.x);
  const dy =
    3 * uu * (p1.y - p0.y) +
    6 * u * t * (p2.y - p1.y) +
    3 * tt * (p3.y - p2.y);

  const angleDeg = (Math.atan2(dy, dx) * 180) / Math.PI;
  return { x, y, angleDeg };
}

export interface AnimatedLetterToken {
  char: string;
  index: number;
}

export interface AnimatedWordGroup {
  word: string;
  letters: AnimatedLetterToken[];
}

export interface SegmentedFinalMessage {
  words: AnimatedWordGroup[];
  emoji: string;
}

/**
 * Splits a trailing-emoji message into word/letter animation tokens while keeping
 * multi-codepoint emoji clusters (such as 👀) completely intact.
 */
export function splitFinalMessageForAnimation(message: string): SegmentedFinalMessage {
  const trimmed = message.trim();
  const tokens = trimmed.split(/\s+/);
  const lastToken = tokens[tokens.length - 1] ?? '';
  const hasTrailingEmoji = lastToken.length > 0 && !/^[\p{L}\p{N}\p{P}]+$/u.test(lastToken);

  const wordStrings = hasTrailingEmoji ? tokens.slice(0, -1) : tokens;
  const emoji = hasTrailingEmoji ? lastToken : '';

  let letterIndex = 0;
  const words: AnimatedWordGroup[] = wordStrings.map((word) => {
    const letters: AnimatedLetterToken[] = Array.from(word).map((char) => {
      const token = { char, index: letterIndex };
      letterIndex += 1;
      return token;
    });
    return { word, letters };
  });

  return { words, emoji };
}
