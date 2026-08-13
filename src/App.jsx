// Ruth Murage
// August 13, 2026
// Photo Shoot Game
//
// A random animal walks across the screen and you click it to take its
// photo before it gets away. Score goes up per photo, round goes up every
// time an animal makes it all the way across.

import { useEffect, useRef, useState } from 'react'
import elephantImg from './images/elephant.png'
import lionImg from './images/lion.png'
import cheetahImg from './images/cheetah.png'
import shutterSound from './sounds/camera-shutter.mp3'
import './App.css'

// The three animals that can show up, with the image to use, how wide to
// draw it, and how fast it "bobs" while walking (cheetah bobs quicker than
// the elephant, just for a bit of personality).
const ANIMALS = [
  { name: 'Elephant', src: elephantImg, width: 250, pace: 0.9 },
  { name: 'Lion', src: lionImg, width: 230, pace: 0.75 },
  { name: 'Cheetah', src: cheetahImg, width: 230, pace: 0.45 },
]

// Shuffles all three animals into a random order. Used as a "bag" so that
// instead of picking a random animal every round (which can get the same
// one twice in a row a lot), each animal shows up exactly once every three
// rounds. avoidFirstName just makes sure the new bag doesn't happen to
// start with whatever animal was just on screen.
function shuffledAnimals(avoidFirstName) {
  const arr = [...ANIMALS]
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[arr[i], arr[j]] = [arr[j], arr[i]]
  }
  if (avoidFirstName && arr.length > 1 && arr[0].name === avoidFirstName) {
    ;[arr[0], arr[1]] = [arr[1], arr[0]]
  }
  return arr
}

// Random vertical lane for the animal to walk along (percent from the top).
function randomTop() {
  return 15 + Math.random() * 55
}

// Random walking speed for the round, so it's not the same every time.
function randomSpeed() {
  return 0.3 + Math.random() * 0.35 // percent of screen width per tick
}

// Where the animal starts (just off the left edge) and where it counts as
// having finished the walk (just off the right edge).
const START_LEFT = -20
const END_LEFT = 115

export default function App() {
  // The current shuffle bag of animals still left to show this cycle.
  // Ref instead of state because changing it shouldn't cause a re-render by itself.
  const bagRef = useRef([])

  function nextAnimal(prevName) {
    if (bagRef.current.length === 0) {
      bagRef.current = shuffledAnimals(prevName)
    }
    return bagRef.current.shift()
  }

  const [animal, setAnimal] = useState(() => nextAnimal()) // which animal is on screen right now
  const [top, setTop] = useState(() => randomTop()) // its lane, percent from top
  const [speed, setSpeed] = useState(() => randomSpeed()) // how fast it's walking this round
  const [left, setLeft] = useState(START_LEFT) // its current horizontal position
  const [score, setScore] = useState(0)
  const [rounds, setRounds] = useState(0)
  const [flash, setFlash] = useState(false) // camera flash overlay, briefly true after a click

  // Keep one Audio object around instead of making a new one every click.
  const audioRef = useRef(null)

  useEffect(() => {
    audioRef.current = new Audio(shutterSound)
  }, [])

  // Moves the animal across the screen. Every 20ms it steps forward by
  // `speed`. Once it reaches the right edge, the round is done: bump the
  // round count, grab the next animal from the bag, pick a new lane/speed,
  // and the walk starts over from the left. Re-runs whenever `animal` or
  // `speed` changes, which is basically "at the start of every round."
  useEffect(() => {
    let pos = START_LEFT
    setLeft(pos)

    const id = setInterval(() => {
      pos += speed
      if (pos >= END_LEFT) {
        clearInterval(id)
        setRounds((r) => r + 1)
        setAnimal(nextAnimal(animal.name))
        setTop(randomTop())
        setSpeed(randomSpeed())
      } else {
        setLeft(pos)
      }
    }, 20)

    return () => clearInterval(id) // stop the old timer before starting a new one
  }, [animal, speed])

  // Clicking the animal: count the photo, flash the screen, play the shutter sound.
  function takePhoto() {
    setScore((s) => s + 1)
    setFlash(true)
    if (audioRef.current) {
      audioRef.current.currentTime = 0 // so quick repeat clicks restart the sound properly
      audioRef.current.play().catch(() => {})
    }
    setTimeout(() => setFlash(false), 150)
  }

  return (
    <div className="game">
      <header className="scoreboard">
        <span className="score-line">Score: {score}</span>
        <span className="round-line">Round: {rounds}</span>
      </header>

      <main className="stage">
        <img
          className="animal"
          src={animal.src}
          alt={animal.name}
          style={{
            left: `${left}%`,
            top: `${top}%`,
            width: `${animal.width}px`,
            animationDuration: `${animal.pace}s`,
          }}
          onClick={takePhoto}
        />
        <div className={`flash ${flash ? 'show' : ''}`} />
      </main>

      <p className="hint">Click the animal to snap a photo before it walks off screen!</p>
    </div>
  )
}
