export default function Card({ name, image, onClick }) {
    return (
        <button onClick={onClick}>
            <span>{name}</span>
            <img src={image} alt={`image of ${name} pokemon`} />
        </button>
    )
}
