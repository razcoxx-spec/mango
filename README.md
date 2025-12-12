# Mango Tap — interactive mango (HTML/CSS/JS)

Simple single-page interactive demo that animates a mango as the user taps/clicks:
1. Peel
2. Halves
3. Quarters
4. Seed
5. Quote

## How to run locally
1. Save the files (`index.html`, `style.css`, `script.js`, `README.md`) in a folder.
2. Open `index.html` in your browser.

## Git + Netlify quick deploy
(Commands below assume git + node already installed — no build step needed)

```bash
# initialize repo
git init
git add .
git commit -m "initial mango-tap"
# create repo on GitHub (or do via web UI). then:
git branch -M main
git remote add origin <your-github-repo-url.git>
git push -u origin main
