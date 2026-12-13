# Initiative Helper

A combat and initiative tracker for running D&D 5e (2014 rules). It's built for an iPhone 12 Pro Max and works as a home-screen app.

## Files

```
index.html             the app (HTML, CSS and JavaScript in one file)
manifest.webmanifest   name, colors and icons for the home-screen app
sw.js                  offline support
icons/                 app icons
```

## Put it on GitHub Pages

1. Create a new repository on GitHub, for example `initiative-helper`.
2. Upload every file above, keeping the `icons` folder as a folder.
3. In the repository, go to **Settings → Pages**. Under **Build and deployment**, choose **Deploy from a branch**, pick `main` and `/ (root)`, and save.
4. After a minute or two, the site is live at `https://<your-username>.github.io/initiative-helper/`.

## Add it to your iPhone

1. Open the site in Safari.
2. Tap **Share**, then **Add to Home Screen**.
3. Open it from the home-screen icon. It runs full screen and works without a connection.

Data is saved on the phone as you go. Safari and the home-screen app keep separate copies, so set up your party in the one you'll use at the table.

## Updating

After you upload a changed file to GitHub, open the app once while online. It loads the newest version. If you change `sw.js`, also change the `CACHE` name in it, for example `initiative-helper-v2`.

## How it works

- **Add (+)** adds PCs and monsters. For monsters, enter a count to add Goblin 1, Goblin 2 and so on. Max HP can be dice like `2d8+2`, rolled separately for each one. Leave initiative blank to roll it. A group shares one roll unless you tick the box to roll each separately.
- **Initiative** lets you enter everyone's initiative on one screen, or roll for the monsters.
- **Start combat / Next turn** moves the highlight down the order from highest to lowest and wraps to the top, adding one to the round each time.
- **Back** undoes the last Next turn, including reminder countdowns. HP changes stay as they are.
- **Tap a row** to open its panel:
  - Use the keypad and **Damage**, **Heal** or **Temp HP**. Temporary HP absorbs damage first. Heal stops at max HP. Each change shows an Undo button for a few seconds.
  - **Note** is for a short condition, like Prone.
  - **Turn reminders** fire at the start or end of that combatant's turn. Remove them when they're done. If you set a number of rounds, the reminder counts down each time it comes up and removes itself at 0.
  - **Details** has name, PC or monster, initiative, init bonus (also used to break ties) and HP. If two combatants are fully tied, buttons appear to choose who acts first.
- Monsters at 0 HP are greyed out and skipped. PCs at 0 HP still get their turn for death saves. The app also reminds you about failed death saves from damage at 0 HP and about instant death from massive damage.
- **Menu (⋯)** has New encounter, which keeps the PCs and their HP and notes and clears the monsters, plus Clear everything and Keep screen awake (shown only if the phone supports it).
- For lair actions, add a combatant named "Lair" with initiative 20 and a low init bonus so it loses ties.
