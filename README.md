# DEAD FILE

Online Russian roulette (and six other ways to lose), alone against strangers or with up to 3 friends. Every player bets one real file
from their own computer.
The revolver has 7 chambers. When it fires, the file of whoever it points at is deleted.

It is a desktop game (an installer, a desktop icon, its own window) that plays over a server in the cloud.
Nobody's computer or router is a server.

## Download and play

Three ways, pick one:

- **Downloaded the code (green Code button, Download ZIP)?** Unzip it and double-click **`PLAY DEAD FILE.cmd`**: it
  downloads the game and installs it.
- **The whole game, no install:** from **[Releases](https://github.com/FIYADH/dead-file/releases/latest)** download
  `DEAD-FILE-<version>-portable.zip`, unzip it, open the `DEAD FILE` folder and double-click **`DEAD FILE.exe`**.
- **The installer:** from the same **Releases** page download `DEAD-FILE-Setup-<version>.exe` and run it.

With the installer:

1. Open **[Releases](https://github.com/FIYADH/dead-file/releases/latest)** and download `DEAD-FILE-Setup-<version>.exe`
   from **Assets**.
2. Run it. Windows shows "Windows protected your PC" because the game is not code-signed: click **More info**, then
   **Run anyway**. It installs in a few seconds, without admin rights, and puts an icon on the desktop.
3. Read the disclaimer, type your name, then **Open a table** and send the code to your friends (they type it and
   press **Join**), or **Play alone** against the strangers.

You need Windows and an internet connection. No install at all: play in Chrome or Edge on a computer at
**https://dead-file.dead-file-cloud.workers.dev**.

The code itself can not hold the game (its main file is 250 MB, over GitHub's limit), so the Code button gives you
the source plus `PLAY DEAD FILE.cmd`. Do not open `game.js` or the other files: they do not run on their own.

## How it is built

| Part | Where | What it does |
|---|---|---|
| `game.js`, `util.js` | shared | All the rules. Only this code knows where the rounds are. |
| `cloud/` | Cloudflare Workers | The table server: one Durable Object runs every table. Also serves the game in the browser. Kept on the owner's PC, not in this repository. |
| `desktop/` | players' PCs | The game app (Electron). Picks and deletes the one file the player bets. |
| `public/` | both | The game screens. The app bundles them; the cloud serves them to browsers. |
| `scene3d/` | build step | The 3D first-person table; `npm run build:scene` writes `public/scene3d.js`. |
| `server.js` | this PC | A local server for development and tests only. Listens on 127.0.0.1, opens nothing to the internet. |

## Put the server online (once)

Live at **https://dead-file.dead-file-cloud.workers.dev** (Cloudflare account signed in on this PC with `npx wrangler login`).
The `cloud/` folder (the Worker and its settings) is not published here; it lives only on the PC that deploys it.
After changing the game, upload it again from that PC:

```
cd cloud
npx wrangler deploy
```

The desktop game reads the server address from `desktop/config.json`.

## Build the installer

```
cd desktop
npm run dist            # dist/DEAD-FILE-Setup-<version>.exe
```

Send that file to your friends. Windows shows "Windows protected your PC" the first time, because the game is not
code-signed: click "More info", then "Run anyway". It installs for the current user without admin rights, adds a
desktop icon, and registers `deadfile://` links so an invite like `deadfile://join/K7QX` opens the table directly.

## How a game goes

1. Open a table, send the invite (the button copies the code and a browser link). Up to 4 players sit; anyone else watches.
2. Each player chooses a file (button or drag and drop), or lets the gun choose (see below), ticks the consent box
   and loads it.
3. The host picks the rules and loads the gun.
4. On your turn, **hold** the button (or space) to pull. Let go early to back out. Wait too long and the gun pulls itself.
5. When it fires, the loser's game deletes their file at once and tells the table.

## The games of the house

The revolver is only one way to lose. The host picks the game in the lobby; whoever loses, their file goes.

| Game | How you lose |
|---|---|
| **Revolver** | 7 chambers, one round (or more). Hold to pull. |
| **Cursed dice** | Roll the bone die. A skull and the gun is loaded for you. A six curses someone: they roll twice next time. |
| **Dead man's hand** | Draw from a deck with Death in it. The Mirror lets you pick who draws next. You may pass once. |
| **Poison cups** | One goblet is poisoned. Drink, or serve a cup to someone else: if it was clean it comes back to you. |
| **Coin of fate** | Call heads or tails. A wrong call blows out one of your candles; when they are all out, the gun. |
| **Hangman's rope** | Guess the sealed word letter by letter. Every miss ties a knot; the last knot hangs you. |
| **Wheel of doom** | Spin. Skip, reverse, curse, or the black slice. Every round one more slice turns black. |

Every table is sealed before the first move (the die rolls, the deck, the cups, the coin flips, the word, the wheel)
and opened at the end, so nobody, not even the server, can change it halfway.

## The table (3D, first person)

You sit at your own chair and see through your own eyes: your hands on the table, your file on the table in front of
you, and the others across it under the room's one light. They stare at you; when someone has the gun, they watch it.
Thin, hunched bodies in heavy coats: real shoulders, arms that hang from them, fingers that drum on the table as the
odds get worse, breathing, rocking, blinking, looking over a shoulder at a sound nobody else heard. The world is drained
of colour except for blood.

**Your face.** Between games, "your face" in the top bar opens the mirror: the camera turns round and you see yourself
across the table. Choose one of eight faces (a cracked plaster grin with a cigarette in its teeth, a long-haired smiler,
an officer in a leather gas mask and a cap, a plague doctor with a crow, a grey rubber gas mask with a hose, a feed sack
with the mouth sewn shut, a head wrapped in gauze with one bloodshot eye left, a cracked porcelain doll), a coat colour,
and a habit: cigarettes, vodka, both or nothing. The others see exactly what you chose. The strangers in solo each wear a
face nobody else at the table wears.

**Habits.** Whoever has a habit keeps it at the table: a bottle, a shot glass and an ashtray stand by their place. They
pour, drink with the head thrown back, put the glass down; they lift the cigarette, take a drag, and the smoke comes out
a moment later. You do it too: **D** takes a drink and **S** a drag, in first person, and everyone at the table sees it.
Nobody drinks with the gun in their hand.

**The sights.** When the gun turns on someone they come apart: they lean away, shake their head, put their hands up or
over their face, sob, and say things ("please", "i have a family", "it was just a file") in a voice made of breath and a
throat, synthesized, nothing recorded. When it clicks they cry with relief. When it is you in the sights your own hands
come up in front of you and you hear your own breath. When someone dies the rest flinch and cover their faces, and the
one who betrayed them sometimes laughs.

**The gun.** A seven-chamber revolver in worn blued steel with a checkered walnut grip. The cylinder turns one chamber
at every pull and spins when someone spins it; the gun kicks when it fires and comes away bloody from a mouth.

**A shot.** Muzzle flash, the head whips aside in a spray of blood and red mist, the heart keeps pumping for a few
beats, the coat soaks through from the collar down. Most fall face-first onto the table, the chair scraping back, and a
wet pool creeps out, runs to the edge and drips onto the floor; some are thrown back, chair and all, onto the floor. The
bottle and the glass go over and the vodka runs out. Whoever sat close wears some of it, and so do you: it hits your
view and runs down until you blink it away. When the file is really deleted, its sheet of paper catches fire where it
lies. If you are the one shot, your own blood hits your eyes and runs down while your view falls onto the table.

**The rooms.** The host chooses where the table stands: the cellar (concrete, pipes, days counted on the wall), the cold
room (white tiles, a drain, meat hooks, a fluorescent tube that will not stay on), room 13 (peeling wallpaper, a bed, a
television showing nothing, a NO VACANCY sign outside), the chapel (stone, pews, a moonlit window, candles everywhere) or
ward 6 (green paint, iron beds, something under a sheet, writing on the walls). Each has its own light and its own sound.

**The title.** Behind the title the table goes on without you: four strangers in the room you last chose drink, smoke,
pass the gun, and once in a long while it fires.

`scene3d/index.js` is the source (three.js). `npm run build:scene` bundles it into `public/scene3d.js`.
Without WebGL the page falls back to the flat 2D table in `public/scene.js` (also used with `?flat`).

**Play alone.** "Play alone" on the title screen seats you with 1 to 3 strangers run by the server: hollow, the widow,
grandfather and the rest. They hesitate, spin, turn the gun on you more often than on each other, whisper while you
hold it, haunt you after they die and leave last words. Their files are made up; yours is not. Nobody else can join a
solo table, and only real files count toward the gun's appetite.

## The crazy parts

- **Let the gun choose.** Give it a folder and it picks one file inside at random, only ever one that could really
  be deleted. The file is sealed: nobody sees which one, not even you. Your sheet of paper on the table is folded
  shut with a red seal. You find out when it dies (the death screen breaks the seal) or when the game ends.
  A small folder is counted so every file has the same chance; a whole drive is walked at random instead.
- **Betrayal.** Aim at a friend instead of yourself. A red laser sight shows everyone who is in danger. If it fires,
  their file dies. If it clicks, the gun comes back to you and you must pull on yourself.
- **Narrator.** A slow, deep voice calls the turns, the odds and the dead, and says goodbye to the file by name.
- **Whispers.** Keys 1 to 0 send a taunt that floats up from your seat.
- **Last words and a tombstone.** The loser types last words; the narrator reads them out. The table sees an obituary
  with the file's size, age and an epitaph that fits its type.
- **Ghosts.** In "last one standing", the dead get one haunt each round: the holder's screen goes black.
- **Live rounds.** 1, 2 or 3 rounds in the gun.
- **Appetite.** The title screen counts how many files the gun has eaten (numbers only, never names).

## Files and responsibility

- A disclaimer opens before the first game: the game deletes real files for good, the player
  chooses the file, any file, and plays at their own risk; the makers are not responsible for lost data or damage.
  It can be read again from the title screen.
- Any file can be bet, Windows and program files included. A system file gets a red warning before it is loaded.
- One rule stays, against cheating: a file that Windows will not let any program delete is refused, because betting it
  would make the player impossible to kill. A file open in another program is refused for the same reason.
- The desktop game deletes only the file the player bet, and only that player's own game deletes it. The game screen
  can not name another path, and neither can the server.
- Files are deleted outright, not sent to the Recycle Bin. A file moved or renamed before the shot escapes; the table
  sees it.
- A player's file never leaves their computer. The server only sees its name, size and last-changed date.

## Faces

Eight masks (the grin, the smiler, the officer, the doctor, the gas mask, the sack, the wrapped, the doll) and four
people who came with nothing over their faces: the mourner, the inmate, the boy and the father. Sunken eyes that
follow the gun, lids that blink and go wide in the sights, mouths that tremble open, tears that will not stop.
Gunshots open the head (switch **gore** to *less* at the top of the table to keep only the blood).

## Fairness

At every load or spin the server publishes a seal (SHA-256 of the round positions and a random nonce) and opens it
when the gun fires; every player's game checks the seal and says so in the log.

## Tests

```
npm test                                   # against the local server
cd cloud && npx wrangler dev --var TIME_SCALE:0.04
TARGET_WS=ws://127.0.0.1:8787/ws npm test  # the same games against Cloudflare's runtime
```

Both modes, reloads, seals, fleeing, the auto-pull, betrayals and backfires, three live rounds, whispers, haunts,
last words, sealed files, solo tables played out against the strangers, and every game of the house played to the
end (seals opened and checked, the right files deleted, the secret never leaked early).
