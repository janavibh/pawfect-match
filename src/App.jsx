import { useEffect, useState } from 'react';
import './App.css';

const MAX_POKEMON_ID = 151;

function App() {
  const [pokemon, setPokemon] = useState(null);
  const [banList, setBanList] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  async function fetchRandomPokemon() {
    setLoading(true);
    setError('');

    try {
      let validPokemon = null;
      let attempts = 0;

      while (!validPokemon && attempts < 20) {
        const randomId = Math.floor(Math.random() * MAX_POKEMON_ID) + 1;
        const response = await fetch(`https://pokeapi.co/api/v2/pokemon/${randomId}`);
        const data = await response.json();

        const name = data.name;
        const type = data.types[0]?.type?.name || 'unknown';
        const ability = data.abilities[0]?.ability?.name || 'unknown';
        const height = `${data.height / 10} m`;
        const weight = `${data.weight / 10} kg`;
        const image = data.sprites.other['official-artwork'].front_default;

        const attributes = [type, ability, height, weight];

        const isBanned = attributes.some((attribute) => banList.includes(attribute));

        if (!isBanned) {
          validPokemon = {
            name,
            type,
            ability,
            height,
            weight,
            image,
          };
        }

        attempts++;
      }

      if (validPokemon) {
        setPokemon(validPokemon);
      } else {
        setPokemon(null);
        setError('No matching Pokémon found. Try removing something from your ban list!');
      }
    } catch (err) {
      setError('Something went wrong while fetching a Pokémon. Please try again.');
    } finally {
      setLoading(false);
    }
  }

  function addToBanList(attribute) {
    if (!banList.includes(attribute)) {
      setBanList([...banList, attribute]);
    }
  }

  function removeFromBanList(attribute) {
    setBanList(banList.filter((item) => item !== attribute));
  }

  useEffect(() => {
    fetchRandomPokemon();
  }, []);

  return (
    <div className="app">
      <aside className="sidebar">
        <h2>Ban List 🚫</h2>
        <p>Click an attribute to stop seeing Pokémon with that trait.</p>

        {banList.length === 0 ? (
          <p className="empty-ban">No banned traits yet.</p>
        ) : (
          <div className="ban-items">
            {banList.map((item) => (
              <button
                key={item}
                className="ban-item"
                onClick={() => removeFromBanList(item)}
              >
                {item} ✕
              </button>
            ))}
          </div>
        )}
      </aside>

      <main className="main-content">
        <section className="hero">
          <p className="eyebrow">Random Pokémon discovery app</p>
          <h1>Pokémon Discovery Lab</h1>
          <p className="description">
            Discover random Pokémon and learn their type, ability, height, and weight.
            Click an attribute to add it to your ban list and customize future results.
          </p>
        </section>

        {error && <p className="error-message">{error}</p>}

        {pokemon && (
          <section className="dog-card">
            <img
              src={pokemon.image}
              alt={pokemon.name}
              className="dog-image"
            />

            <div className="dog-info">
              <h2>{pokemon.name}</h2>

              <div className="attributes">
                <button onClick={() => addToBanList(pokemon.type)}>
                  Type: {pokemon.type}
                </button>

                <button onClick={() => addToBanList(pokemon.ability)}>
                  Ability: {pokemon.ability}
                </button>

                <button onClick={() => addToBanList(pokemon.height)}>
                  Height: {pokemon.height}
                </button>

                <button onClick={() => addToBanList(pokemon.weight)}>
                  Weight: {pokemon.weight}
                </button>
              </div>
            </div>
          </section>
        )}

        <button className="discover-button" onClick={fetchRandomPokemon}>
          {loading ? 'Discovering...' : 'Discover Pokémon ⚡'}
        </button>
      </main>
    </div>
  );
}

export default App;