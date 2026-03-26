const PokemonCard = ({ pokemon }) => {
  return (
    <div style={{ textAlign: "center", padding: "20px" }}>
      <img src={pokemon.image} alt={pokemon.name} />
      <h2>{pokemon.name.toUpperCase()}</h2>
      <p>{pokemon.description}</p>
    </div>
  );
};

export default PokemonCard;