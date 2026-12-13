# PickDeck — Category Selector & Randomizer

An interactive, zero-dependency category randomizer web app ready for instant deployment on **Vercel**.

## Features

- **Category Stepper**: Starts with *"A Favorite color of"* (plus starter categories) and lets you rename, add, delete, and step smoothly with **Prev / Next** (or `←` / `→` arrow keys).
- **Two Randomizer Modes**:
  - **Slot Reel**: Animated spotlight randomizer with suspenseful deceleration, live color accents, and confetti celebration.
  - **Spin Wheel**: Smooth high-DPI spinning wheel with animated top pointer and Web Audio tick effects.
- **Custom Choices with Auto-Colors**: Add choices individually, paste comma-separated items (`Red, Blue, Mint`), or use **Bulk Edit**. Color names automatically map to real swatches, and any swatch can be customized.
- **Locked-In Result Reveal**: Once an item is picked, the stage locks into a bold **Picked!** reveal card showing the category prompt and final winning item (also displayed right on the category rail pill), with **Next →** highlighted to move on or **Pick Again** to re-roll.
- **Spin Duration Control (Seconds & Minutes)**: Set how long the randomizer spins (`3s`, `5s`, `10s`, `30s`, `1 min`, `2 min`, `5 min`, or custom `min` + `sec` up to 60 minutes) with a live spin countdown and a **Stop & Reveal** button to lock in early anytime.
- **Countdown Timer**: Built-in round timer with presets (`Off`, `10s`, `15s`, `30s`, `1m`, `3m`, or custom seconds), animated progress bar, final-3-second audio beeps, **Time's Up!** alert, and optional **Auto-start on pick**.
- **Full Screen Presentation Mode**: Click **Full Screen** (or press `F`) to focus on the stage card, timer, and big randomizer without editor clutter — great for screensharing, TVs, or party rounds.
- **Elimination Mode**: Optionally remove choices after they are picked (no repeats), with one-click **Restore all**.
- **Summary & Sharing**: View all picked answers across categories, copy the summary, or generate a **Share** URL that embeds your custom categories and choices.

## Deploy to Vercel (1 Minute)

### Option 1: GitHub + Vercel Dashboard (Easiest)
1. Push this folder to a GitHub repository.
2. Go to [vercel.com/new](https://vercel.com/new), import the repository, and click **Deploy**.
3. No build command or environment variables needed — Vercel detects static files and `vercel.json` automatically.

### Option 2: Vercel CLI
```bash
npx vercel
```
Follow the prompts to deploy directly to a live `*.vercel.app` URL.

## Local Preview
```bash
python3 -m http.server 3000
```
Then open `http://localhost:3000`.
