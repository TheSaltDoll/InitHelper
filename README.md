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
3. Open it from the home-screen icon. It runs full screen and works without a connection. On a weak or patchy connection, it opens from the copy saved on the phone after about 3 seconds instead of waiting for the network.

Data is saved on the phone as you go. Safari and the home-screen app keep separate copies, so set up your party in the one you'll use at the table.

## Updating

Upload the changed files to GitHub, replacing the old ones, then open the app while online. It loads the newest version straight away, or, on a slow connection, the next time you open it. Data saved by an earlier version carries over. Each new version also changes the `CACHE` name in `sw.js` so phones replace their saved copy: this version is `initiative-helper-v16`, and the next one is `initiative-helper-v17`.

### If saved data can't be read

If the app ever can't read its saved data (after a bad update, say), it doesn't overwrite it. It sets the data aside, starts fresh, and shows a note. The menu then has three buttons for it:

- **Load set-aside data** tries again, for example after a fix has been uploaded. It replaces the current data, with Undo.
- **Copy set-aside data** puts it on the clipboard so it can be sent for repair. If the phone won't allow that, the text is shown so you can copy it by hand.
- **Delete set-aside data** removes it, with Undo.

In the rare case that the phone has no room to keep a copy, the app saves nothing until you load or delete the data, so it's never overwritten.

## How it works

### Turn order
- **Add (+)** adds PCs and monsters. For monsters, enter a count to add Goblin 1, Goblin 2 and so on. Max HP can be a number or dice like `2d8+2`, rolled separately for each one; the dice are kept with the monster. Leave initiative blank to roll it.
- **More details** (the fold-out under Note) sets temporary HP, saving throw bonuses, damage resistances, immunities and vulnerabilities, condition immunities, and legendary actions and resistances for everyone being added, so a group of four gets them all at once. It clears after each add.
- **Roll initiative for each one separately** is ticked to start with. Untick it to give monsters with the same name and bonus one shared roll; a newcomer then joins the initiative of its kind already in the fight. The app remembers your choice and uses it everywhere monsters' initiative is rolled: when adding, on the Initiative screen, and when a saved encounter starts. The same box is on all three screens.
- **Initiative** lets you type everyone's initiative on one screen or roll for the monsters.
- **Start combat / Next turn** moves the highlight down the order and wraps to the top, adding one to the round each time.
- **Back** undoes the last Next turn, including reminder countdowns and conditions that ended. HP changes stay as they are.
- **Changing initiative mid-combat** never skips anyone or gives anyone a second turn. However it changes (typed or rolled on the Initiative screen or under Details, a new init bonus or tie order, or Wild Shape), the combatant keeps its place for the rest of the round and moves to its new place when the next round starts. Until then its row is tagged “moves next round”. A combatant added mid-round acts this round only if its place is still to come. So does a PC added with its initiative blank, once you type it in.

### A combatant's panel (tap a row)
- **HP:** use the keypad with **Damage**, **Heal** or **Temp HP**. Pick a damage type to apply resistances automatically. Temporary HP absorbs damage first, and every change shows an Undo button for a few seconds. **Reaction used** clears itself at the start of the creature's turn. Legendary action and resistance counters appear here once they're set under Details. **Wild Shape** is at the bottom (see below).
- **Conditions:** tap any of the 15 conditions, or Concentrating, to add or remove it. Exhaustion has a level from 1 to 6, and Concentrating can name the spell. **Add with a save or duration, or to several** lets you:
  - give one condition to several combatants at once;
  - choose how it ends, under **How it ends**. Use any of these together, and whichever happens first ends it:
    - **a save:** each target saves at the end or start of its own turn, and a success removes it from that target;
    - **a time limit:** until the end or start of a chosen creature's next turn, or a number of rounds counted on a chosen creature's turn;
    - **concentration:** it ends if the caster stops concentrating.

    For example, Hold Person is Paralyzed with a Wis save at the end of each turn, a 10-round limit, and the caster's concentration. With none of these set, it stays until you remove it. A condition or status with a time limit in rounds shows how many are left on its tag in the list, for example "Paralyzed · 3 rounds".

  The Conditions tab also has the free-text note and a short rules summary for every condition.
- **Condition immunities** (under Details, or More details when adding) stop the app from giving a creature those conditions. In its Conditions tab an immune condition is dashed and marked “immune”, and tapping it says why instead of adding it. In the Add condition panel, anyone immune to the condition you pick is marked, and Add leaves them out and says so. A condition the creature already has can still be removed. Invisible and Incapacitated aren't in the list, since no creature is immune to them.
- **Custom statuses** track effects that aren't official conditions, such as Bless, Hunter's Mark, Rage, Bardic Inspiration or a monster's lingering effect. Pick **Custom…** in the Add condition panel, or tap **New custom status…** in the Conditions tab. Give it a name and an optional one-line effect, like "+1d4 to attacks and saves." Custom statuses work like conditions: several targets at once, and any of the ways of ending, together. They show as teal tags, and the effect shows in the list on a line of its own under the combatant's name, as many lines as it needs. They never pop up on a turn unless you give them a save or a turn reminder.
- **On its turn** (in the Add condition panel) attaches a turn reminder to each target: damage with an optional save, or a note, at the start or end of its turn. The reminder is added with the condition or status and removed whenever it ends: by hand, by a save, when its time runs out, or when the caster's concentration ends. Example: Tasha's Caustic Brew is a custom status with 2d4 acid at the start of the target's turn, tied to the caster's concentration.
- **Saved custom statuses** remember everything you set: effect, how it ends (a save and a time limit can both be saved), the turn reminder, and whether it's a concentration spell. Statuses saved by earlier versions keep working. They appear as quick-tap buttons in every Conditions tab, most recent first. A status saved with only a name and effect adds in one tap. Anything more opens the panel filled in, with the caster set to whoever's turn it is, so you can check it before tapping Add. Tapping a status that's already on the combatant removes it.
- **Reminders:** each reminder is a note, a save, damage or healing, and comes up at the start or end of this creature's turn. It can affect the creature itself, chosen **Others** (an engulfed or grappled target), or **Ask each time** (an aura). Damage can allow a save for half, for no damage, or to end the effect. Set a number of rounds to make it count down and remove itself, and tie it to someone's concentration if it should end with that.
- **Details:** name, PC or monster, initiative, init bonus (also breaks ties), HP, HP dice for monsters (rolled for fresh HP when a saved encounter starts), saving throw bonuses (used when the app rolls a save), damage resistances, immunities and vulnerabilities, condition immunities, legendary actions and resistances, tie order, and Remove from combat.

### Popups when you tap Next turn
- End-of-turn reminders for the creature finishing, then start-of-turn reminders for the creature starting.
- Saves have **Passed** and **Failed** buttons. Damage, healing and group saves open a panel where you tap **Roll**, or type what you rolled at the table. Every in-app roll can be replaced with a typed number.
- The app checks each save total against the DC and picks Passed or Failed for you. You can still choose the other one (for Legendary Resistance, Bless or an automatic fail), and the line under the save then says so, for example "Total 15, passes DC 13, but you chose Failed."
- A creature that is paralyzed, stunned or otherwise incapacitated is flagged at the start of its turn.

### Concentration
- Concentrating creatures have a violet ring and tag.
- Damage to a concentrating creature brings up a check at DC 10 or half the damage, whichever is higher, which you can roll or enter.
- Concentration ends on a failed check, at 0 HP, or when the creature becomes incapacitated, paralyzed, petrified, stunned or unconscious. The app then offers to remove every condition and reminder tied to it.
- It also ends once the spell is over, when the last thing tied to the caster's concentration ends:
  - a time limit runs out (Hold Person's 10 rounds), and the turn popup says so; Back puts it back;
  - the last target makes its save, and the message after the save says so; Undo puts it back;
  - you remove the last of it by hand (a condition, a custom status or a reminder), and the panel says so.

  While anything else is still tied to it, such as Hold Person on a second goblin, the caster keeps concentrating. A caster concentrating with nothing tied to it (Fly, say) keeps concentrating until you remove the tag.

### Wild Shape
Any combatant can take a beast's form: a druid, or a monster that shapechanges.

- **Wild Shape** (at the bottom of the HP tab) asks for the beast's name, hit points (a number, or dice like `5d10+5` rolled for you), initiative bonus, Str, Dex and Con saves, and damage resistances, immunities and vulnerabilities. Beasts you've used are listed under **Used before**, and one tap fills everything in.
- The combatant takes the beast's HP, init bonus, Str, Dex and Con saves and damage resistances. Its Int, Wis and Cha saves, conditions, notes, reminders and concentration stay as they are, and so does any temporary HP. The app remembers its own HP, bonus, saves and resistances.
- Initiative keeps its roll and takes the new bonus: a druid at 15 with +2 who becomes a bear with +0 is at 13. Before initiative is rolled, the bonus is simply swapped. In combat, the new place takes effect next round (see Turn order).
- The row has a leaf-green **Wild Shape** tag and shows the beast's HP, with the combatant's own HP in small type under it. Healing heals the beast, up to its max.
- **Revert to normal form** (on the HP tab) brings back the combatant's own HP as they were when it shifted, and its own bonus, saves and resistances.
- **Reaching 0 HP in beast form** reverts it, and the damage left over carries over to its own HP. A PC can then drop to 0 as usual, and massive damage is measured against its own max. A concentrating creature makes one check for the whole hit.
- Shifting and reverting have Undo, and a forced revert is undone with the damage's Undo. Wild Shape's uses and its time limit aren't tracked.

### Dropping to 0 HP
- Monsters at 0 HP are greyed out and skipped.
- PCs at 0 HP become unconscious and prone, and get a death save at the start of their turn. Tap Success or Failure, or roll or enter the d20: a 1 counts as two failures, and a 20 brings them back with 1 HP.
- Damage at 0 HP adds a failure, with a button to add a second for a crit.
- Massive damage causes instant death.
- Healing wakes a PC up but leaves them prone.

### Saved encounters
Set up fights before the session and call them up when you need them.

1. **Set one up** in the list as usual: add the monsters with + (HP dice like `2d6`, and More details for saves, resistances, condition immunities and legendary actions), then add any reminders (a fire aura, say) and notes.
2. **Save it:** open **⋯ → Saved encounters**, give it a name (or leave the suggested one) and tap **Save encounter**. Only the monsters are saved, never the PCs. With **Remove them from the list after saving** ticked (the default), the monsters are cleared away, ready for you to set up the next one.
3. **During the session,** open Saved encounters and tap **Start**. It replaces any monsters in the list and resets the round, like New encounter, and your PCs stay. It then rolls fresh HP for monsters that have HP dice and initiative for every monster (separately or shared, as the box above the list says), and opens the Initiative screen so you can type in the PCs' rolls. If a fight is under way, Start asks you to tap again first. Undo on the Initiative screen puts things back as they were.
4. **Delete** an encounter once you've used it. Each one shows when you started it, so you can see which are done.

Saving under a name that's already in the list replaces that encounter. To change one, start it, make your changes, and save it again under the same name. Monsters added with a plain number for Max HP keep that number; you can give a monster HP dice later under Details. A monster saved in beast form starts in it, with its beast HP as saved; its HP dice roll fresh HP for its own form. Every action here has Undo, and Clear everything keeps your saved encounters.

### Menu (⋯)
- **Add a condition or status to several** opens the Add condition panel with no one picked yet, so you can choose several combatants at once.
- **Saved encounters** (see above), with how many are saved.
- **New encounter** clears the monsters and keeps PCs' HP, notes and exhaustion. Saved custom status names stay available.
- **Forget saved custom statuses** empties the quick-tap list. Statuses already on combatants stay.
- **Forget saved beast forms** empties the Used before list in the Wild Shape panel. Anyone in beast form stays that way.
- **Clear everything** empties the list and resets the round. Saved encounters, custom statuses and beast forms are kept.
- **Keep screen awake**, shown only if the phone supports it.
- **Set-aside data**, shown only when saved data couldn't be read (see above).

### Lair actions
Add a combatant named "Lair" with initiative 20 and a low init bonus so it loses ties.

Condition summaries are paraphrased from the System Reference Document 5.1, available under the Creative Commons Attribution 4.0 license.
