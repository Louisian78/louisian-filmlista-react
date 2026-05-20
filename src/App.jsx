//Importerar useState så att data kan sparas och ändras i appen
import { useState } from "react";
import AddMovieForm from "./components/AddMovieForm";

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

         <AddMovieForm
  title={title}
  setTitle={setTitle}
  rating={rating}
  setRating={setRating}
  handleSubmit={handleSubmit}
  />

   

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
