# Soul Pager

A pocket guide for the mobile game BLEACH: Soul Resonance, in English and Simplified Chinese:

- **Today:** banners with a pull / only-if / skip verdict, events, what is coming (including Chinese-server previews), redeem codes, news, and a daily, weekly and monthly checklist.
- **Characters:** tier list, character builds (how to play, skill order, stamps, duplicates, partners, cheaper options, upgrade materials, tips), recommended teams, and Rate teams: pick any three for a score out of 100 with notes and better swaps, the best teams overall or per type, the best teams for each character, saved teams and share links (#t=id,id,id).
- **Guides:** beginner roadmap, Jade and shop spending, pulls and pity, stamps, a guide for each game mode, team building, combat, an upgrade-materials list and an English ↔ Chinese glossary.
- **Tools:** pull planner (numbers typed in by hand), level-up calculator and banner calendar. Search covers everything.

Every fact carries a label for how sure it is (official, guides agree, one source, CN server, rumor) and links to its sources.

Personal fan guide, not affiliated with the game's makers. Character art belongs to its owners.

## Install on iPhone

Open the site in Safari, tap Share, then Add to Home Screen. It opens full screen and works offline. Checklist ticks, used codes, planner numbers, your team, saved teams and the characters you marked as not owned stay on the phone.

## Updating (notes for Claude)

Everything is plain files; there is no build step on the server. The page re-checks every file in the app when it opens, so most updates are a JSON edit.

| File | What it holds |
|---|---|
| `news.json` | Redeem codes and news: `updated`, `howto`, `codes[]` (`code`, `rewards`, `expires`, `status`), `items[]` (`date`, `tag`, `title`, `body`, `url`). |
| `data/today.json` | `banners[]` (`id`, `name`, `kind` limited/stamp/rerun/standard, `start`, `end`, `units`, `verdict` pull/maybe/skip, `why`, `conf`, `source`), `events[]` (`name`, `start`, `end`, `what`, `shop[]` in buy order, `tips`), `boss` (or null) and `upcoming[]` (`date`, `name`, `units`, `note`). |
| `data/chars.json` | `chars[]`: `id`, `name`, `short`, `vr` (version), `fac`, `rar`, `role`, `type`, `rel`, `tiers` (`story`, `boss`, `ua`: T0–T4 or null), `summary`, `pull` (`verdict` must/good/optional/skip, `why`), `dupes`, `stamps` (`signature`, `sets`, `stats`), `skills`, `play` (how to play), `partners`, `subs`, `tips[]`, `reruns[]` (YYYY-MM-DD); plus `teams[]` (`id`, `name`, `type`, `mode`, `units`, `subs`, `why`). |
| `data/guides.json` | `guides[]`: `id`, `tag` (start/spend/pulls/stamps/materials/modes/combat), `title`, `summary`, `sections[]` (`h`, `body.en[]`, `body.zh[]`; a line starting with `- ` is a bullet). |
| `data/materials.json` | `items[]` (`id`, `name`, `kind` exp/ascend/weapon/skill/stamp/currency/other, `rar`, `use`, `from`, `days[]` Mon…Sun, `conf`, `sources`), `byType` and `byRole` (which item ids each type or role needs; shown on character pages), `costs` (tables or null). |
| `data/glossary.json` | `terms[]`: `en`, `zh`, `kind` (currency/item/mode/system/stat/status), `note`. |

Rules for content:

- Every text is `{"en": "...", "zh": "..."}`. Write in your own words, short, for a phone. Use Chinese-server names for game terms (see the glossary).
- Every entry has `conf` (`official`, `guide`, `community`, `cn-server`, `rumor`), `sources` or `source` (https links) and, where it fits, `checked` (YYYY-MM-DD). Leave unknown things out instead of guessing.
- Character ids are the `id`s in `data/chars.json`. A new character needs an entry there and a picture `pics/<id>.<ext>`; add the picture to the `ART` list near the top of the script in `index.html`, and bump `V` in `sw.js`.
- Rate teams (src/lab.js) is a rule-of-thumb score, not a damage calculation: tier in the chosen mode (45), role spread (15), shared type (15), synergy (25) from `partners`, guide `teams` and `boost` (content-drafts/boosts.json: characters whose kit buffs allies of one type, each with its source). Grades: S 95+, A 85+, B 72+, C 58+. Better partners, teams and boost data make it better.
- A mode tab (Story, Boss, Unknown Adventure) only appears once its tiers differ from another mode's, so fill `tiers.boss` or `tiers.ua` only from a source that ranks that mode.
- Set `updated` in each file you change. When pictures or icons change, bump `V` in `sw.js` so phones fetch the new files.
- The page checks every file as it loads: a field that is missing or wrong is skipped, never shown broken.

The interface text lives in `index.html` (English is the key; the Chinese is in `ZH`). Checklist starting lists are `TASKS`, `WTASKS` and `MTASKS`; players can rename them, and their own list wins.
