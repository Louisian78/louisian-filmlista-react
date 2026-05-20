//Importerar useState så att data kan sparas och ändras i appen
import { useState } from "react";

import "./App.css";

function App() {
  //Sparar användarens titel
  const [title, setTitle] = useState("");
  //Sparar användarens filmval
  const [movies, setMovies] = useState([]);
  //Sparar användarens betyg
  const [rating, setRating] = useState("0");

  //Funktion som körs när användaren klickar på "spara film"
  function handleSubmit(e) {
    e.preventDefault();

    //Kontrollerar att titel inte är tom
    if (title.trim() === "") {
      alert("Du måste lägga till en filmtitel");
      return;
    }
    //Kontrollerar att betyg anges
    if (rating === "0"){
      alert("Du måste ange ett betyg.");
      return;
    }
    //Skapar ett nytt filmobjekt
    const newMovie = {
      title: title,
      rating: Number(rating)
    };
    //Lägger till ny film i listan tillsammans med alla tidigare filmer
    setMovies([...movies, newMovie]);
    //Tömmer formuläret efter att filmen lagts till
    setTitle("");
    setRating("0");

  }

  function deleteMovie(indexToDelete) {
    const updateMovies = movies.filter((movie, index) => index !== indexToDelete);
    setMovies(updateMovies);
  }
  //Sorterar filmerna alfabetiskt
  function sortByTitle() {
    const sortedMovies = [...movies].sort((a, b) =>
    a.title.localeCompare(b.title)
  );

  setMovies(sortedMovies);
  }

  function sortByRating() {
    const sortedMovies = [...movies].sort((a, b) => b.rating - a.rating);
    setMovies(sortedMovies);
  }

  return (
    <div className="container">
      <h1>Louisians filmlista</h1>

      <form onSubmit={handleSubmit}>
        <fieldset>
          <legend>Lägg till en bra film tack.</legend>

          <label htmlFor="title-field">Titel:</label>
          <input
           type="text"
           id="title-field"
           className="form-control"
           value={title}
           onChange={(e) => setTitle(e.target.value)}
           />

           <label htmlFor="rating-field">Betyg</label>
           <select
            id="rating-field"
            className="form-control"
            value={rating}
            onChange={(e) => setRating(e.target.value)}
           >


           <option value="0">Sätt betyg:</option>
           <option value="1">1</option>
           <option value="2">2</option>
           <option value="3">3</option>
           <option value="4">4</option>
           <option value="5">5</option>
          </select>

          <input
          type="submit"
          className="btn btn-success mt-3"
          value="Spara film"
          />
        
          
        </fieldset>
      </form>

      <hr />

      <h2>Filmer</h2>
      <button
          type="button"
          className="btn btn-primary me-2 mb-3"
          onClick={sortByTitle}
          >
            Sortera alfabetiskt
          </button>

          <button
          type="button"
          className="btn btn-primary mb-3"
          onClick={sortByRating}
          >
            Sortera efter betyg
            </button> 
      <ul className="list-group">
        {movies.map((movie, index) => (
          <li key={index} className="list-group-item">
            {movie.title}{" "}

            {Array.from({ length: movie.rating }).map((_, starIndex) => (
              <span key={starIndex}>⭐</span>
            ))}

            <button
            type="button"
            className="btn btn-danger btn-sm float-end"
            onClick={() => deleteMovie(index)}
            >
              X
            </button>
              
          </li>
        ))}

          
        
      </ul>
    </div>
  );
}
    

export default App;
