# Soul Pager

A personal companion web app for the mobile game BLEACH: Soul Resonance: stamina timer, pull planner, roster and teams, redeem codes and news, in English and Simplified Chinese.

Personal fan tool, not affiliated with the game's makers. Character art belongs to its owners.

## Install on iPhone

Open the site in Safari, tap Share, then Add to Home Screen. It opens full screen and works offline. Your data stays on the phone: use Settings → Backup to keep a copy or move it to another device.

## Updating (notes for Claude)

Everything is plain files; there is no build step on the server.

- **News and redeem codes:** edit `news.json` (shape: `updated`, `howto`, `codes[]`, `items[]`, every text as `{"en": "...", "zh": "..."}`). The app fetches it on every open, so nothing else needs to change.
- **Characters:** the `R` list in `index.html`. Each row is `[id, "Name · Version", rarity, role, type, faction, tier, confidence, release date]`. Add a Chinese name to `ZHN` and a picture as `pics/<id>.<ext>`, then add it to `ART`.
- **Tiers:** the tier in `R` is the tier-list default. Players can pick their own tier per character (saved on the phone as `tiers`), and that pick wins over `R`, so updating `R` only changes characters they haven't set themselves.
- **Checklists:** the starting daily, weekly and monthly lists are `TASKS`, `WTASKS` and `MTASKS` in `index.html` (English text, with Chinese in `ZH`). Players can edit each list (saved as `lists`), and an edited list wins, so changing these only affects players who kept the defaults. Weekly resets on the day set in Settings (`wday`, Monday by default); monthly resets on the 1st.
- **Banners:** the `B0` list in `index.html` (`n`/`nz` names, `k` kind, `s`/`e` UTC start and end, `u` character ids).
- When `R` or `B0` changes, set `DATA_AT` to the date of the update.
- When pictures or icons change, bump `V` in `sw.js` so phones fetch the new files.
