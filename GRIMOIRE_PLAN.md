# Grimoire: build plan

A Windows app for your Yu-Gi-Oh cards: scan them with your phone, build fair decks from what you own, and run game night.

**Built for:** 200–300 English cards, casual play with friends.

## 1. Ground rules

- **Your cards only.** Every deck uses copies you actually own.
- **Works offline** after the first download. Scanning needs your home Wi-Fi, not the internet.
- **No accounts, no subscription.** Your data stays on your PC.
- **Original art for the app.** The mascot, effects and themes are our own. Real card images come from the card database.
- **Personal use.** Card text and images belong to Konami, so the app shouldn't be sold or shipped with them inside.

## 2. Technology

| Part | Choice | Why |
|---|---|---|
| App shell | Tauri 2 | Small Windows app with a Rust core |
| Logic | Rust | Scanning, database, deck algorithm, phone server |
| Screens | Svelte + TypeScript | Easy animations |
| Storage | SQLite (`rusqlite`) | One file, easy to back up |
| Phone server | `axum` | Serves the phone page over Wi-Fi |
| Text reading | Windows built-in OCR (`windows` crate) | Free, offline |
| Art matching | `image` + `image_hasher` | Confirms uncertain scans |
| Animation | CSS, Svelte transitions, PixiJS for particles | Card flips and summon effects |

**On your PC already:** Rust 1.96, Node 24, npm and Git. Tauri also needs the Microsoft C++ Build Tools, which Milestone 0 checks. Windows 11 normally includes WebView2.

## 3. Card data (YGOPRODeck API)

Checked against its [API guide](https://ygoprodeck.com/api-guide/):

- Free, version 7. It gives names, text, stats, archetype, set codes, rarity, prices and banlist status.
- Limit: 20 requests per second. Going over blocks you for an hour.
- Download and store the data and images locally. Hotlinking images can get your IP blacklisted.

So the app downloads the card list once, checks `checkDBVer.php` at startup (at most daily), and downloads each image once, when first needed.

**Rules** have no automatic feed. The app has a plain-language guide that we write, plus a link to the official rulebook. The banlist updates with the card data; the written guide updates with app updates.

## 4. Scanning

1. The PC shows a QR code.
2. Your phone opens the page. Nothing to install.
3. You take a photo with the phone's camera.
4. The PC straightens the card and reads the name, set code and passcode.
5. It matches them against the card list, using the art if unsure.
6. A sure match is added with an animation. An unsure one shows up to 3 choices.

**Modes**
- **Single:** one card per photo. Most accurate. Built first.
- **Grid:** up to 9 cards per photo, about 34 photos for 300 cards. Small print may be unreadable, so set and rarity can need a close-up.
- **Pack opening:** scan new pulls with a rarity reveal.

Typing a name always works as a fallback. Rarity, 1st edition and condition are confirmed by you.

**Safety:** the server runs only while the scan or duel screen is open. The QR code carries a one-time key. Your scanner can add cards; friends' phones can only view cards and run the duel. Windows may ask to allow the app on private networks.

## 5. Deck engine

**Card tags:** each card gets labels from its text and stats, such as attacker, removal, draw, search, protection or special summon. You can correct a wrong label.

**Deck score (0–100)** combines:
- card strength
- teamwork (archetype, type, attribute, cards that name each other)
- level balance, so you aren't stuck with big monsters
- opening-hand odds, from thousands of simulated draws
- monster / spell / trap mix, starting near 20 / 12 / 8 for 40 cards

**Generator:** picks a theme from your strongest groups, fills the deck, then keeps swapping cards while the score improves. Styles: competitive, fun, or challenge.

**Rival decks:** builds both together, never reusing a physical card, and swaps until their scores are close. Match results then adjust each deck's rating.

**Tips:** deck doctor warnings, how to play your key combos, and "you're 3 cards away" upgrades.

**Limit:** the score is an estimate. It can't fully understand every card effect, so real games are the test of fairness.

## 6. All features

| Area | Features |
|---|---|
| Collection | Scanning, full art and description, search and filters, binder/page/box location, duplicates, condition, estimated value, lend tracker, card of the day |
| Decks | Builder, generator, rival decks, deck doctor, tips, test hands, missing-card upgrades, challenge decks, `.ydk` import and export |
| Rules | Rules guide, tap-a-term learn mode, banlist status, house rules |
| Duel | Life points, turn phases, coin, dice, duel log, phone sidekick |
| Game night | Friend profiles, match history, deck roulette, handicap slider, draft night, tournament, boss battle, story campaign |
| Style | Four themes (Arcane Purple, Star Apprentice, Ancient Gold, Shadow Realm), mascot, summon effects, achievements |

**Mascot:** Quill, an original apprentice mage with a floating spellbook, who delivers tips.

**Animation rules:** quick (under half a second for everyday actions), skippable, and with a "reduce motion" switch.

**Collection size:** each 40-card deck needs 40 physical cards, so 300 cards make about 7 at most, and fewer good ones. Larger tournaments rotate shared decks. Draft limits player count to what you own.

## 7. Layout

```
grimoire/
  src/                 screens (Svelte)
  phone/               phone page
  src-tauri/src/
    carddb/            download, update, search
    collection/        owned copies, locations, loans
    scan/              image cleanup, OCR, matching
    decks/             tags, score, generator, doctor
    game/              duels, history, draft, tournament
    server/            phone connection
  content/             rules, tips, campaign, themes
```

**Main data:** `cards`, `printings`, `owned_copies`, `locations`, `loans`, `decks`, `deck_cards`, `players`, `matches`, `house_rules`, `achievements`.

## 8. Build order

Each step ends with something you can try.

### Version 1: collect and build
| Step | Work | Done when |
|---|---|---|
| 0 | Project setup, app window, first theme | The app opens on your PC |
| 1 | Card download, search, card view | You can find Dark Magician and read it offline |
| 2 | **Scanning test** with 30 of your real cards | At least 27 are right or in the 3 choices |
| 3 | Collection, locations, duplicates, value | Your whole collection is in |
| 4 | Deck builder and deck doctor | You can save a legal 40-card deck |
| 5 | Generator and rival decks | You play a real match with two of them |
| 6 | Rules guide, learn mode, animations, backup | Backup restores correctly; Windows installer works |

Step 2 comes early because scanning is the biggest risk.

### Version 2: play
| Step | Work | Done when |
|---|---|---|
| 7 | Friend profiles, duel table, phone sidekick | A full duel is tracked from two phones |
| 8 | Match history, ratings, handicap | Results change deck ratings |
| 9 | Test hands, tips, upgrades, house rules | Your house banlist affects generated decks |
| 10 | Grid scan, pack opening, lend tracker, card of the day | A 9-card photo imports |

### Version 3: game night
| Step | Work | Done when |
|---|---|---|
| 11 | Deck roulette, challenge decks, boss battle | Each produces playable decks |
| 12 | Draft night and tournaments | A 4-player draft and bracket finish |
| 13 | Story campaign, achievements, all themes, mascot | Campaign is playable start to end |

### Which Claude model for each step

**Sonnet 5.5** is the everyday builder. **Opus 5.5** takes the hard parts, where a wrong design is costly to redo.

| Step | Work | Model | Why |
|---|---|---|---|
| 0 | Project setup | Sonnet 5.5 | Standard setup |
| 1 | Card download and search | Sonnet 5.5 | Clear, well-defined work |
| 2 | Scanning test | **Opus 5.5** | Hardest technical risk |
| 3 | Collection | Sonnet 5.5 | Regular screens and database |
| 4 | Deck builder and doctor | Sonnet 5.5 | Clear rules to follow |
| 5 | Generator and rival decks | **Opus 5.5** | Needs careful algorithm design |
| 6 | Rules, animations, backup, installer | Sonnet 5.5 | Polish; have Opus check backup and restore |
| 7 | Duel table and phone sidekick | **Opus 5.5** for the phone connection, Sonnet 5.5 for screens | Several devices must stay in sync |
| 8 | History, ratings, handicap | Sonnet 5.5 | Simple math and screens |
| 9 | Test hands, tips, house rules | Sonnet 5.5 | Builds on the deck engine |
| 10 | Grid scan and collection extras | **Opus 5.5** for grid scan, Sonnet 5.5 for the rest | Finding 9 cards in one photo is tricky |
| 11 | Roulette, challenges, boss battle | Sonnet 5.5 | Reuses the generator |
| 12 | Draft and tournaments | Sonnet 5.5 | Known formats |
| 13 | Campaign, achievements, themes, mascot | Sonnet 5.5 | Mostly content and visuals |

**Other models**
- **Haiku 5.5:** small chores, such as wording changes, simple tips or renaming things.
- **Fable 5.2:** only if Opus stays stuck on a problem, most likely scanning or deck balance.

**Tips**
- Start a new session for each step and point it at this file.
- If Sonnet fails twice on the same bug, switch to Opus.
- After steps 2, 5 and 7, run `/code-review` before moving on.

## 9. Testing

- **Rust tests** for deck rules (40–60 main, up to 15 extra, copy limits, never more than you own), scoring and brackets.
- **Scan test set:** your own photos, including foils, glare and sleeves, rerun after each scanning change.
- **Fairness check:** play rival decks and watch whether one keeps winning.

## 10. Risks

| Risk | Plan |
|---|---|
| Glare or foils break scanning | Retake hint, art match, type the name |
| Phone can't reach the PC | Same Wi-Fi check, firewall help, photo import from a folder |
| Weak decks from a small collection | Fun and fairness first, show upgrades |
| Card database changes or goes away | Everything is stored locally |
| Too many features at once | Finish and play Version 1 before Version 2 |
