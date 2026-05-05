import { useState } from "react";
import MovieTable from "./MovieTable";

export default function MovieInput() {
  const [movies, setMovies] = useState([]);
  const [formats, setFormats] = useState([]);

  function handleCheckbox(e) {
    console.log(e);
    const { value, checked } = e.target;
    if (checked) {
      setFormats([...formats, value]);
    } else {
      setFormats(formats.filter((f) => f !== value));
    }
  }

  function handleSubmit(e) {
    e.preventDefault();
    console.log(e);
    const newMovie = {
      movieName: e.target.movieName.value,
      actor: e.target.actor.value,
      releaseDate: e.target.releaseDate.value,
      state: e.target.state.value,
      formats: formats,
    };

    setMovies([...movies, newMovie]);
    e.target.reset();
    setFormats([]);
  }

  return (
    <div>
      <form onSubmit={handleSubmit}>
        <input name="movieName" placeholder="Movie Name" /> <br />
        <input name="actor" placeholder="Actor" /> <br />
        <input name="releaseDate" type="date" /> <br />
        <label>Type: </label>
        <input type="checkbox" value="2D" onChange={handleCheckbox} /> 2D
        <input type="checkbox" value="3D" onChange={handleCheckbox} /> 3D
        <input type="checkbox" value="IMAX" onChange={handleCheckbox} /> IMAX
        <br />
        <label>State: </label>
        <select name="state">
          <option value="Maharashtra">Maharashtra</option>
          <option value="Delhi">Delhi</option>
          <option value="Goa">Goa</option>
        </select>
        <br />
        <button type="submit">Add Movie</button>
      </form>

      <hr />
      <MovieTable movies={movies} />
    </div>
  );
}
