import { useState } from 'react'
import ScoreDisplay from './components/ScoreDisplay'
import Gameboard from './components/Gameboard'
import './App.css'



function App() {
  const [score, setScore] = useState(0)
  const [bestScore, setBestScore] = useState(0)
  const [clickedPokemon, setClickedPokemon] = useState([])
  const [pokemon, setPokemon] = useState([])

  function handleCardClick(id) {
    console.log(id)
  }
  return (
    <>
    <ScoreDisplay currentScore={score} bestScore={bestScore}/>
    <Gameboard pokemon={pokemon} handleCardClick={handleCardClick}/>
    </>
  )
}

export default App
