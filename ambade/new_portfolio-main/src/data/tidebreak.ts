// Tidebreak, kept in code until it is added to Sanity
// (sanity-drafts/tidebreak.ndjson holds the same entries for import).
// Facts come from the Tidebreak project: README.md, docs/designs/tidebreak.md
// and post_build_review_report.md. The bot figures are from a benchmark run on
// 2026-12-05 (2,000 random fleets per level, the game's own chooseShot).

let n = 0;
const key = () => `k${++n}`;
const span = (text: string) => ({ _type: 'span', _key: key(), text, marks: [] });
const p = (text: string, style = 'normal') => ({ _type: 'block', _key: key(), style, markDefs: [], children: [span(text)] });
const h3 = (text: string) => p(text, 'h3');
const li = (text: string) => ({ ...p(text), listItem: 'bullet', level: 1 });
const quote = (text: string, attribution: string) => ({ _type: 'calloutBlock', _key: key(), quote: text, attribution });
const image = (imageUrl: string, caption: string, altText: string) => ({ _type: 'imageBlock', _key: key(), imageUrl, caption, altText });
const spec = (specs: [string, string][]) => ({ _type: 'techSpecBlock', _key: key(), specs: specs.map(([label, value]) => ({ label, value })) });

const SITE = 'https://tidebreak.ambade.me';

export const tidebreak = {
  _id: 'local-tidebreak',
  title: 'Tidebreak',
  slug: { current: 'tidebreak' },
  description: 'A browser game of hidden fleets, against a bot or a friend, where only the server knows where the ships are.',
  imageUrl: '/images/tidebreak/tidebreak-battle.jpg',
  phoneImageUrl: '/images/tidebreak/tidebreak-battle.jpg',
  tags: ['Game', 'TypeScript', 'Cloudflare Workers', 'Durable Objects'],
  demoUrl: SITE,
  demoLabel: 'Play at tidebreak.ambade.me',
  date: '2026-12',
  publishedAt: '2026-12-05T12:00:00+05:30',
  body: [
    h3('What it is'),
    p('Tidebreak is an original naval grid-guessing game for the browser. Each player hides five ships (Leviathan, Warden, Corsair, Lancer and Skiff) on a 10 by 10 grid, then the players take turns calling one square at a time. The shooter hears hit or miss, and when a ship’s last square is hit, which ship went down. The first to sink all five wins.'),
    p('There are three ways to play, and none needs an account: against a bot at Easy, Normal or Hard; against a friend through an invite link; or against the next stranger who presses Quick match.'),
    image('/images/tidebreak/tidebreak-battle.jpg', 'A game against the Hard bot: it has sunk four of my five ships, and I have six hits', 'Tidebreak battle screen with the player’s waters on the left and the enemy waters on the right'),
    h3('How it works'),
    li('Bot games run entirely in the browser and make no network calls, so they keep working offline and cost nothing to serve.'),
    li('Each live game is one Cloudflare Durable Object. It holds both fleets, talks to both players over WebSockets, and is the only place that knows where the ships are.'),
    li('All the rules live in one pure state machine shared by the browser and the server, so bot games and live games follow the same code.'),
    li('Every message to a player is built by one function, viewFor(state, seat). Until the game ends, it never reads the opponent’s fleet.'),
    li('Live games have clocks: 120 s to place, 45 s a turn, three missed turns forfeit, 100 s to come back after a disconnect, 30 minutes at most. A refresh keeps your seat.'),
    li('The site runs on the Cloudflare Workers free plan. Durable Objects hibernate when idle, so an empty site costs nothing.'),
    image('/images/tidebreak/tidebreak-deploy.jpg', 'Placing the fleet: tap a ship, then a square, or scatter them at random', 'Tidebreak fleet placement screen with five ships on the grid and a list of ships'),
    h3('Stack'),
    spec([
      ['Client', 'TypeScript with no UI framework, built by Vite'],
      ['Server', 'Cloudflare Workers, two Durable Object classes (match rooms and a lobby), WebSocket hibernation'],
      ['Shared', 'One rules reducer, the viewFor projection, the protocol and the bots'],
      ['Tests', '178 unit and Workers-runtime tests (Vitest), Playwright end-to-end on desktop and a 390 x 844 phone'],
      ['Size', 'About 4,700 lines of TypeScript, not counting tests'],
    ]),
    image('/images/tidebreak/tidebreak-phone.jpg', 'On a phone, the enemy grid comes first and your own waters shrink below it', 'Tidebreak battle screen on a phone'),
    h3('Status'),
    p('Tidebreak is live at tidebreak.ambade.me. The capacity figures (about 150 live games a day on the free plan) are calculated from Cloudflare’s published limits, not yet measured on a real game, and the name has not been checked for trademarks.'),
  ],
};

const postHidden = {
  _id: 'local-post-tidebreak-hidden',
  title: 'Only the server knows where the ships are',
  slug: { current: 'tidebreak-hidden-fleets' },
  author: 'Aditya Ambade',
  publishedAt: '2026-12-05T12:00:00+05:30',
  excerpt: 'How Tidebreak keeps a player from reading the enemy fleet out of the browser, and a test that proves it.',
  imageUrl: '/images/tidebreak/tidebreak-battle.jpg',
  tags: ['Tidebreak', 'Game', 'Cloudflare'],
  body: [
    p('In a game of hidden ships, the whole game is the hiding. If the enemy fleet is anywhere in your browser, in memory or in a network message, anyone with developer tools can find it. So I built Tidebreak, a naval grid-guessing game for the browser, around one rule: during a live game, the enemy fleet never leaves the server.'),
    h3('One way out'),
    p('Each live game is a Cloudflare Durable Object, a small server process that holds both fleets and talks to both players over WebSockets. It never sends its raw state. Every message to a player is built by one function, viewFor(state, seat), which returns the player’s own fleet, the shots fired at them, and their own shots at the enemy: hit or miss, and on the shot that sinks a ship, that ship’s name and squares.'),
    p('The opponent’s fleet appears in the view only once the game is over. Everything else the view says about the enemy comes from the player’s own shot records, which are filled in at the moment of each shot.'),
    quote('The per-seat projection. Every message that leaves a live room is built from this function, so it is the anti-cheat boundary.', 'src/shared/view.ts'),
    h3('A test that tries to break it'),
    p('A rule like that is easy to state and easy to break by accident: one helpful field in a status message and the fleet leaks. So the guarantee is tested directly. The non-interference test plays 2,000 random games of up to 150 steps each, with shots, placements, disconnects, timeouts, resignations and rematches. After every step, for each player, it swaps the opponent’s fleet for a different random fleet and checks that the player’s view, and the error for a random shot, stay exactly the same.'),
    p('If nothing a player receives changes when the hidden fleet changes, the player cannot learn the hidden fleet from it. A second test reads the real WebSocket frames from the server and checks that no frame before the end carries the enemy fleet, or a sunk square the player did not fire at.'),
    h3('What I turned down'),
    li('Peer-to-peer games with commit and reveal: each player commits to a fleet and reveals it at the end. A cheater can still lie about hits and quit before the reveal, so cheating is caught only after the game is ruined.'),
    li('Vercel: its serverless functions cannot hold WebSockets, so live play would need a paid realtime service.'),
    li('HTTP polling instead of WebSockets: about 1,200 requests a game, which would cap the free plan at about 80 games a day.'),
    li('Bot games on the server: nothing is at stake against a bot, so they run in the browser and cost no quota.'),
    h3('The bots, measured'),
    p('Bots see only what a human sees: viewFor for their own seat. Easy fires at random. Normal hunts on a checkerboard and follows a line of hits. Hard counts, for every ship still afloat, every position that fits what it knows, and fires at the square most of them cover.'),
    p('To put numbers on that, I ran each level against the same 2,000 random fleets, using the game’s own bot code. These are shots needed to sink all five ships:'),
    spec([
      ['Easy', '95.3 shots on average (median 97)'],
      ['Normal', '51.5 on average (median 53), worst game 68'],
      ['Hard', '44.6 on average (median 44), worst game 73'],
      ['Thinking time', 'Hard takes under a tenth of a millisecond a move'],
    ]),
    p('Hard wins on average but not every time: its worst game took more shots than Normal’s worst, because a probability map can be confidently wrong.'),
    image('/images/tidebreak/tidebreak-phone.jpg', 'Mid-game against the Hard bot on a phone: the enemy grid first, your own waters below', 'Tidebreak battle screen on a phone'),
    h3('On a free plan'),
    p('The whole game runs on the Cloudflare Workers free plan. A 10-minute live game costs about 6 requests and at most about 77 GB-s of Durable Object time, so the server admits 150 live games a UTC day and offers a bot game after that. Those figures are calculated from Cloudflare’s published limits, not yet measured on a real game. One setting switches live play off without touching bot games.'),
    p('Before calling it done, three separate reviews went over the built code, for security, client bugs and drift from the design. The security review found two high-severity problems: idle sockets that could lock a player out of their own game, and a rematch loop that could spend the whole day’s quota. Both are fixed and covered by tests. You can play it at tidebreak.ambade.me.'),
  ],
};

export const tidebreakPosts = [postHidden];
