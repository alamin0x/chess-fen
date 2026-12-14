# Chess Screenshot to FEN

Share or upload a chess screenshot — the position is detected on-device,
you get the FEN, and Stockfish analysis (best move, eval, top 3 lines)
runs right in the browser. No need to open another app.

- Lichess-style board (fixed 8×8 grid) with cburnett pieces
- Detection matches the actual cburnett piece artwork against each square
- Tap any square to correct a piece; red dot = unsure detection
- Rotate board, side to move, orientation and castling options
- **Analysis:** Stockfish 10 WASM (single-threaded, ~655 KB, lazy-loaded
  only when you tap Analyze; cached after first use). Depth 12/16/20,
  MultiPV 3, best-move arrow + eval bar. All on-device.
- **Install / share:** PWA with share target. In Chrome on Android tap
  "Install app" (or ⋮ → Add to Home screen). After installing, sharing an
  image from the gallery/video apps to "Screenshot FEN" opens the site
  with the image already loaded and auto-detected.
- Copy FEN, open in Lichess, recent FEN history

Live: https://alamin0x.github.io/chess-fen/

Pieces: cburnett set by Colin M. L. Burnett (GPLv2+ / BSD), via Lichess.
Engine: Stockfish 10, compiled to WebAssembly by Niklas Fiekas
(lichess-org/stockfish.js), GPLv3 — see `engine/LICENSE-stockfish.txt`.
