# Pokémon FireRed Chess — Ready for GitHub Pages

This repository is a Vite + React single-page chess app themed with Pokémon (FireRed-style).
Pieces use logical mapping:
- King — Charizard
- Queen — Mewtwo
- Rook — Onix
- Bishop — Alakazam
- Knight — Rapidash
- Pawn — Charmander

Sprites are loaded from the PokeAPI raw sprite repository (no local sprite files required).

## How to run locally

1. Install dependencies:
```bash
npm install
```

2. Start dev server:
```bash
npm run dev
```

Open the URL shown by Vite in your browser.

## How to deploy to GitHub Pages

1. Create a new GitHub repo and push the project.
2. Build the project:
```bash
npm run build
```
3. Serve the `dist/` folder. (Use GitHub Pages by following GitHub's Pages instructions, or deploy `dist/` to Netlify.)

## How to deploy to Netlify

1. Create a Netlify account and connect your GitHub repo.
2. Set build command: `npm run build`
3. Set publish directory: `dist`
4. Deploy. Netlify will provide a public URL.

## Notes

- Promotion currently auto-promotes to Mewtwo (queen). You can change promotion behavior inside `src/App.jsx`.
- If you prefer to bundle sprites locally, replace the `spriteUrl(...)` function calls with local `/sprites/xxx.png` paths and place images inside a `public/sprites/` folder.
