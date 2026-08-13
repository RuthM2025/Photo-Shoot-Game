# Photo Shoot Game

Ruth Murage
August 13, 2026

A React game where you photograph wildlife - a random animal walks across
the screen and you click it before it gets away. Score goes up per photo,
round goes up every time an animal makes it all the way across, whether
or not you got the shot.

## Requirements checklist

| Requirement | Where it's implemented |
|---|---|
| New React application | Vite + React project (`package.json`, `src/main.jsx`, `src/App.jsx`) |
| Styled with CSS | `src/App.css`, `src/index.css` |
| Background image for the game | `src/images/background.svg`, set in `.game` in `App.css` |
| Three animal images with transparent backgrounds | `src/images/elephant.png`, `lion.png`, `cheetah.png` |
| Image filenames stored in an array; one appears randomly each round | `ANIMALS` array in `App.jsx`, drawn via `nextAnimal()` / `shuffledAnimals()` |
| Animal walks across the screen | `left` state animated in the walking `useEffect` in `App.jsx` |
| Sound plays when a photo is taken (MP3) | `src/sounds/camera-shutter.mp3`, played in `takePhoto()` |
| Score count displayed at the top | `.score-line` in the scoreboard header |
| Round count, up every completed left-to-right walk | `.round-line`, incremented when the animal reaches the right edge |

## Running it

```bash
npm install
npm run dev
```

Then open the localhost URL it prints.

## Controls

Click the animal before it walks off the right edge to take its photo.
Score is +1 per photo. Round is +1 every time an animal finishes its walk
across the screen, whether you photographed it or not.

## Project structure

```
src/
  App.jsx              main game component
  App.css              game styling
  main.jsx             React entry point
  index.css            base styles
  images/
    background.svg      savanna background
    elephant.png
    lion.png             transparent-background animal photos
    cheetah.png
  sounds/
    camera-shutter.mp3  shutter sound played on each photo
```

## Testing

Tested by actually running the game in a browser after each change (not
just reading the code), checking the console for errors along the way.

- Walking: confirmed the animal moves left to right every round and
  restarts from the left edge for the next one.
- Random animal choice: watched several rounds go by and logged the order
  animals appeared in. All three show up, and since it's drawn from a
  shuffled "bag" instead of picking fresh each round, each animal shows up
  once every 3 rounds with no back-to-back repeats - e.g. one run logged:
  `Cheetah, Lion, Elephant, Cheetah, Elephant, Lion, Elephant, ...`
- Score: clicking the animal bumps `Score:` by exactly 1 and fires the
  shutter sound.
- Round: letting an animal walk off screen bumps `Round:` by exactly 1 and
  immediately starts the next one with a new animal/lane/speed.
- Sound: confirmed `camera-shutter.mp3` loads and plays with no errors.
- Console stayed clean through load, multiple rounds, and repeated rapid
  clicking (checked the flash and sound don't break when spammed).
