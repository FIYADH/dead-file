# DEAD FILE

Online Russian roulette, alone against masked strangers or with up to 3 friends. Every player bets one real file
from their own computer.
The revolver has 7 chambers. When it fires, the file of whoever it points at is deleted.

It is a desktop game (an installer, a desktop icon, its own window) that plays over a server in the cloud.
Nobody's computer or router is a server.

## How it is built

| Part | Where | What it does |
|---|---|---|
| `game.js`, `util.js` | shared | All the rules. Only this code knows where the rounds are. |
| `cloud/` | Cloudflare Workers | The table server: one Durable Object runs every table. Also serves the game in the browser. |
| `desktop/` | players' PCs | The game app (Electron). Picks and deletes the one file the player bets. |
| `public/` | both | The game screens. The app bundles them; the cloud serves them to browsers. |
| `scene3d/` | build step | The 3D first-person table; `npm run build:scene` writes `public/scene3d.js`. |
| `server.js` | this PC | A local server for development and tests only. Listens on 127.0.0.1, opens nothing to the internet. |

## Put the server online (once)

Live at **https://dead-file.dead-file-cloud.workers.dev** (Cloudflare account signed in on this PC with `npx wrangler login`).
After changing the game, upload it again:

```
cd cloud
npx wrangler deploy
```

The desktop game reads the server address from `desktop/config.json`.

## Build the installer

```
cd desktop
npm run dist            # dist/DEAD-FILE-Setup-1.0.0.exe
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

## The table (3D, first person)

You sit at your own chair and see through your own eyes: your gloved hands on the table, your file on the table in
front of you, and the others across it under one hanging lamp. Each one is one of five: a cracked plaster mask with
empty eyes and a grin cut too wide, smoking; a long-haired man whose smile shows every tooth; an officer in a peaked
cap and a leather gas mask with amber goggles; a plague doctor under a wide hat with a red-eyed crow on his shoulder;
a grey rubber gas mask with a hose, under a hood. They stare at you; when someone has the gun, they watch it.
Thin, hunched bodies in heavy coats: real shoulders, arms that hang from them, fingers that drum on the table as the
odds get worse, breathing, rocking. The world is drained of colour except for blood.

The gun slides across the table to whoever has the turn. They pick it up and put the barrel in their own mouth, or aim
it at the friend they chose (a red laser from the muzzle; when it is you, you look down the barrel). On your turn your
own hand raises it to your mouth and you look down at it. The hammer cocks as the trigger is held and the hand shakes. A shot: muzzle flash, the head
whips aside in a spray of blood and red mist, the body falls face-first into the splash, the heart keeps pumping for a
few beats, the coat soaks through from the collar down, a wet pool creeps out unevenly, runs to the edge of the table
and drips onto the floor.
When the file is really deleted, its sheet of paper catches fire where it lies and lights the faces around it.
If you are the one shot, your own blood hits your eyes and runs down while your view falls onto the table.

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
last words, sealed files, and solo tables played out against the strangers.
