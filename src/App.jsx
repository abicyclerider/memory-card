import { useState, useEffect } from 'react'
import ScoreDisplay from './components/ScoreDisplay'
import Gameboard from './components/Gameboard'
import './App.css'

function getRandomIntegers(min, max, count) {
  // 1. Create an array representing the range of numbers
  const range = [];
  for (let i = min; i <= max; i++) {
    range.push(i);
  }

  // 2. Shuffle the array using the Fisher-Yates (Knuth) algorithm
  for (let i = range.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [range[i], range[j]] = [range[j], range[i]]; // Swap elements
  }

  // 3. Take the first 'count' elements from the shuffled array
  return range.slice(0, count);
}

async function fetchPokemon(id) {
  const response = await fetch(`https://pokeapi.co/api/v2/pokemon/${id}`)
  const data = await response.json()
  return {id: data.id, image: data.sprites.front_default, name: data.name}
}

async function fetchRandomPokemon(count=12, maxId = 1010) {
  const randomIds = getRandomIntegers(1, maxId, count)
  const fetchPromises = randomIds.map(id => fetchPokemon(id))
  const pokemonArray = await Promise.all(fetchPromises)
  return pokemonArray
}

function shuffleArray(originalArray) {
  // Create a shallow copy of the original array to avoid modifying it
  const array = [...originalArray]; 
  let currentIndex = array.length;
  let randomIndex;

  // While there remain elements to shuffle
  while (currentIndex !== 0) {
    // Pick a remaining element
    randomIndex = Math.floor(Math.random() * currentIndex);
    currentIndex--;

    // And swap it with the current element
    [array[currentIndex], array[randomIndex]] = [
      array[randomIndex],
      array[currentIndex],
    ];
  }

  return array;
}

function App() {
  const [score, setScore] = useState(0)
  const [bestScore, setBestScore] = useState(0)
  const [clickedPokemon, setClickedPokemon] = useState([])
  const [pokemon, setPokemon] = useState([])

  function handleCardClick(id) {
    const alreadyClicked = clickedPokemon.includes(id)
    if (!alreadyClicked) {
      setClickedPokemon([...clickedPokemon, id])
      setScore(score + 1)
      if (score + 1 > bestScore) {
        setBestScore(score + 1)
      }
    } else {
      setScore(0)
      setClickedPokemon([])
    }
    console.log(id)
    setPokemon(shuffleArray(pokemon))
  }

  useEffect(() => {
    async function loadPokemon() {
      const data = await fetchRandomPokemon()
      setPokemon(data)
    }
    loadPokemon()
  }, [])

  return (
    <>
    <ScoreDisplay currentScore={score} bestScore={bestScore}/>
    <Gameboard pokemon={pokemon} handleCardClick={handleCardClick}/>
    </>
  )
}

export default App
