# Chess Screenshot to FEN

Upload a screenshot of a chess position, press **Get FEN**, and copy the FEN
into your practice app.

- Lichess-style board (fixed 8×8 grid) with cburnett pieces
- Detection matches the actual cburnett piece artwork (the set Lichess uses)
  against each square — fully on-device, the image never leaves your phone
- Tap any square to correct a piece; red dot = unsure detection
- Side to move, board orientation and castling options
- Copy FEN, open in Lichess, recent FEN history

Pieces: cburnett set by Colin M. L. Burnett (GPLv2+ / BSD), via Lichess.

## Hosting

This repo is private, so GitHub Pages does not serve it. To put it online:
Vercel → Add New Project → import `alamin0x/chess-fen` → Deploy
(no build settings needed, it is a single `index.html`).
