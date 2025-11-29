# Memory Card Game - Project Progress

## Project Overview
Building a Pokemon-themed memory card game using React. The game shuffles cards when clicked, tracks current/best scores, and fetches Pokemon data from the PokeAPI.

## Learning Focus
- State management with useState
- Side effects with useEffect
- Component composition and props
- Data fetching from APIs

## Technology Stack
- React 19.2.0
- Vite 7.2.4
- Pico CSS (via CDN)
- PokeAPI for Pokemon data

## Component Architecture

```
App (holds all state)
├── ScoreDisplay (displays current score & best score)
└── GameBoard (displays all the cards)
    └── Card (individual Pokemon card) - rendered multiple times
```

## State Structure (in App.jsx)

```javascript
const [score, setScore] = useState(0)
const [bestScore, setBestScore] = useState(0)
const [clickedPokemon, setClickedPokemon] = useState([])
const [pokemon, setPokemon] = useState([])
```

## Completed Work

### ✅ Phase 1: Setup
- [x] Installed Pico CSS via CDN link in index.html
- [x] Planned component architecture
- [x] Planned state structure and data flow

### ✅ Phase 2: Components Created

**ScoreDisplay.jsx** - COMPLETE
```javascript
export default function ScoreDisplay({ currentScore, bestScore }) {
    return (
        <div>
            <p>Current score: {currentScore}</p>
            <p>Best score: {bestScore}</p>
        </div>
    )
}
```
- Takes currentScore and bestScore as props
- Pure component - no state or useEffect needed
- React automatically re-renders when props change

**Card.jsx** - COMPLETE
```javascript
export default function Card({ name, image, onClick }) {
    return (
        <button onClick={onClick}>
            <span>{name}</span>
            <img src={image} alt={`image of ${name} pokemon`} />
        </button>
    )
}
```
- Uses semantic `<button>` element for accessibility
- Receives name, image URL, and onClick callback
- Descriptive alt text for screen readers

**Gameboard.jsx** - COMPLETE
```javascript
import Card from "./Card"

export default function Gameboard({ pokemon, handleCardClick }) {
    return (
        <div>
            {pokemon.map(p => (
                <Card
                    key={p.id}
                    name={p.name}
                    image={p.image}
                    onClick={() => handleCardClick(p.id)}
                />
            ))}
        </div>
    )
}
```
- Maps over pokemon array to create Card components
- Uses pokemon.id as unique key
- Passes onClick as arrow function to capture specific pokemon ID

**App.jsx** - BASIC STRUCTURE COMPLETE
```javascript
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
```
- All state variables initialized
- Components wired up with correct props
- Placeholder handleCardClick function (just logs ID for now)

## Key Learning Points Covered

1. **Event Handlers with Arguments**
   - `onClick={handler}` - passes function reference (no arguments)
   - `onClick={() => handler(arg)}` - arrow function needed to pass arguments
   - `onClick={handler()}` - WRONG! Calls immediately during render

2. **Props vs State**
   - Props flow down from parent to child
   - State lives where it's needed by multiple components (lifted to App)
   - Child components notify parents via callback props

3. **Semantic HTML**
   - Use `<button>` for clickable/interactive elements (accessibility)
   - Provides keyboard navigation and screen reader support automatically

4. **Array Methods in React**
   - Use `.map()` to render lists of components
   - Each item needs unique `key` prop (use ID, not array index)
   - Use `.includes()` to check if item exists in array

5. **Template Literals**
   - JSX interpolation: `{variable}`
   - Template literal interpolation: `${variable}`

## Remaining Work

### 🔄 Phase 3: Data Fetching (NEXT UP)
- [ ] Learn about useEffect hook and when it runs
- [ ] Fetch random Pokemon from PokeAPI
- [ ] Handle loading states
- [ ] Populate pokemon state with fetched data

**PokeAPI endpoint:** `https://pokeapi.co/api/v2/pokemon/{id}`
- IDs range from 1-1010
- Each Pokemon object has: id, name, sprites.front_default (image URL)

### 📋 Phase 4: Game Logic
- [ ] Implement card click handler logic:
  - Check if pokemon.id is in clickedPokemon array
  - If new: increment score, add to clickedPokemon, shuffle cards
  - If duplicate: game over, reset clickedPokemon, keep best score
- [ ] Build card shuffling algorithm (Fisher-Yates shuffle)
- [ ] Update best score when current score exceeds it
- [ ] Handle win condition (all cards clicked once)

### 🎨 Phase 5: Styling
- [ ] Add CSS classes for grid layout
- [ ] Style cards with Pico CSS
- [ ] Make responsive
- [ ] Add visual feedback for interactions

### 🧪 Phase 6: Testing & Deployment
- [ ] Test game flow
- [ ] Fix any bugs
- [ ] Deploy to GitHub Pages or similar

## Important Implementation Notes

### Pokemon Data Structure
```javascript
const pokemon = [
  {
    id: 25,
    name: 'pikachu',
    image: 'https://...'
  },
  // ... more pokemon
]
```

### Checking Clicked Pokemon
```javascript
if (clickedPokemon.includes(pokemonId)) {
  // Already clicked - game over logic
} else {
  // New click - increment score logic
}
```

### useEffect for Data Fetching (TO BE IMPLEMENTED)
```javascript
useEffect(() => {
  // Fetch pokemon data from API
  // Only run once when component mounts
}, []) // Empty dependency array = run once
```

## Git Setup - TO DO FIRST
```bash
# Initialize git locally
git init

# Create initial commit
git add .
git commit -m "Initial commit: Set up React app with components"

# Create GitHub repo and set remote
gh repo create --source=. --public

# Push to GitHub
git push -u origin main
```

## How to Resume

You're at a good stopping point. All components are built and wired together. The next major phase is:

1. **Fix git setup** (see commands above)
2. **Implement useEffect to fetch Pokemon data**
   - Discuss when useEffect runs
   - Learn about dependency arrays
   - Fetch 12 random Pokemon from PokeAPI
   - Update pokemon state with fetched data

The app currently shows scores (0 and 0) but no cards because pokemon array is empty. Next step is filling that array with real data!

## Questions to Explore Next Session

1. When does useEffect run with different dependency arrays?
2. How do you fetch data from an API in React?
3. How do you handle async operations with useEffect?
4. What is the cleanup function in useEffect?
5. How do you generate random Pokemon IDs?
