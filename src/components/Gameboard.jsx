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
