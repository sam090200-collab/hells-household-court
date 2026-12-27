# Hell's Household Court

![The poster: Judge Luci raises her gavel in front of an erupting volcano, with the cast around her](docs/poster.jpg)

Your fridge is suing you. Court is at eight.

**[Sit in the gallery](https://hells-court-cal2j.sprites.app/)**: the live courtroom, open to visitors until January 7, 2027. Best on a laptop, with sound. **[Watch the trailer](https://x.com/yngqchn853305/status/2137123854942351750)** (1:45).

Every night an agent wakes up on a [Fly Sprite](https://fly.io/sprites), pulls evidence about your household out of Box, and holds a trial. The expired milk weeps. The treadmill testifies about the laundry. Judge Luci, half angel and half demon, finds you guilty, with a hug, and her sentence is tomorrow's to-do list. The next night the court pulls the evidence again and checks.

## What happens at eight

1. A Sprite automation wakes the Sprite and runs `npm run court`.
2. The clerk lists `Hell's Household Court/Evidence` in Box and picks the files that matter tonight.
3. The judge checks every overdue order: done, not done, or no proof either way. A verdict needs a line that is really in a file, word for word, and the code checks that. Without one, the court says it does not know.
4. The judge opens a new case with two exhibits and one to three small orders.
5. The judge also writes the eight lines only tonight's evidence can give. `src/script.mjs` sets them among lines written by hand for each character (`src/lines.mjs`), and `src/stage.mjs` turns that into camera moves, cut-ins and gavel hits.
6. The episode, the verdict and the docket are saved back to Box. The Sprite goes back to sleep.

The court only jokes about milk, laundry and procrastination. Illness, bodies, money, grief and other people are off limits, and if the evidence points to a hard day, the court adjourns.

No key is ever on the Sprite. Box is reached through its Sprites connector. Claude is reached through the Claude connector, or through the Claude Code that ships with every Sprite.

## Try it without any account

    npm install
    npm test
    npm run demo     # two nights for a made-up household; Box and Claude's answers are stand-ins
    npm run serve    # http://localhost:8080

## Run it on a Sprite

1. In the Fly dashboard, under **Connectors**, add **Box** and allow your Sprite. For the model, either add **Claude**, or open the Sprite's console once and sign in to `claude`.
2. Copy this folder to the Sprite and run `npm install`.
3. `npm run seed` puts the made-up household in Box. Or use your own files: receipts, a chore list, a calendar export. Plain text, CSV, JSON or ICS.
4. `npm run court` holds the first trial.
5. Show the courtroom, from inside the Sprite: `sprite-env service register http --port 8080 --protocol http -- node src/serve.mjs`. Its address is private until you open it. Before you do, end the command with `-- env COURT_DESK=closed node src/serve.mjs` instead, so that strangers can't file evidence or spend your model credit.
6. Every night at eight, from your own computer:

       fly sprites automations create -o my-org court nightly \
         --cron '0 20 * * *' --timezone Asia/Taipei \
         --exec --after sleep_if_woken --timeout 20m \
         -- /bin/sh -c 'cd /home/sprite/court && npm run court >> data/court.log 2>&1'

   The live demo runs `npm run evening` instead: it first adds what happened since the last hearing in the made-up household, including what its owner did about the court's orders in a to-do app, then holds court. The court never sees a log line from the future.

To sit more often, put every hour in both places: `--cron '0 8,14,20 * * *'` and `COURT_HOURS=8,14,20`. Each hearing then gives orders that end before the next one.

Settings: `COURT_HOURS` (default `20`), `COURT_ZONE` (default `Asia/Taipei`), `COURT_FOLDER`, `COURT_MODEL`, `COURT_MODEL_VIA` (`connector` or `claude-code`).

## The courtroom

`web/` is the player: three.js, no framework, one page. `viewer/` holds its source and the scripts behind it (props, score, voices, and `film.mjs`, which films an episode frame by frame).

The four character models are not here, because they may not be redistributed, so the page stops at the loading screen until you add your own. Put four VRM models in `web/m/` as `luci.glb`, `seth.glb`, `shen.glb` and `kro.glb`, and the file sizes in `#sizes` in `web/index.html`. The agent and its tests run without them.

To rebuild `web/court.js`: `cd viewer && npm install && npm run build`.

## Made of

The agent, the courtroom, its props and its score were made for this entry, with Claude Code. The four character models (Luci, Seth, Shen and Kro) and Luci's voice come from [Havenby](https://havenby.com.tw), an earlier project by the same author.

Luci's voice is an AI voice, made from a real person's recording with their consent. It may not be used to make other voices. The other voices are AI voices too, designed from text descriptions, and none of them copies a real person. The household in `demo/` is made up.

The poster was painted by an AI image model, FLUX 3 Image klein, running on the author's own PC, from a layout of the real character models. The title was set by hand.

The score arranges two public-domain tunes, Shchedryk and Dies irae, played with the FluidR3 soundfont (MIT). Fonts: New Rocker, Limelight, Josefin Sans, Noto Serif TC and Noto Sans TC (SIL Open Font License). The player uses three.js and three-vrm (MIT).

## Licence

The code is MIT, see [LICENSE](LICENSE). The MIT licence does not cover the characters, their art and models, or the recordings of the character voices in `web/a/`, or the poster. Those belong to Havenby and may not be reused.
