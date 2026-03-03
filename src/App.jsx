import { useEffect, useState } from "react";
import axios from "axios";

export default function App() {
  const [characters, setCharacters] = useState([]);
  const [page, setPage] = useState(1);

  function fetchCharacters(currentPage) {
    axios.get(`https://rickandmortyapi.com/api/character?page=${currentPage}`)
      .then(response => {
        setCharacters(response.data.results)
      })
      .catch(error => console.warn(error))
  }

  useEffect(() => {
    fetchCharacters(page)
  }, [page]);

  function nextPage() {
    setPage(() => setPage(page + 1));
  }

  function prevPage() {
    if (page > 1) {
      setPage(() => setPage(page - 1));
    }
  }

  return (
    <main className="container">
      <header>
        <h1>
          React Data Fetching: Rick & Morty
        </h1>

        <section className="pagination">

          {page > 1 ? (<button className="pagination-button" onClick={prevPage}>Previous Page</button>) : ('')}
          <button className="pagination-button" onClick={nextPage}>Next Page</button>
        </section>
      </header>


      <section className="characters">
        {characters.map(character => (

          <article key={character.id} className="character">
            <div className="character-image">
              <img src={character.image} alt="" />
            </div>
            <div className="character-info">
              <p className="character-name">
                {character.name}
              </p>
              <p className="character-origin">
                {character.origin.name} - {character.status === 'Alive' ? "vivo" : "meno vivo"}
              </p>
            </div>

          </article>
        ))}
      </section>
    </main>
  );

}
