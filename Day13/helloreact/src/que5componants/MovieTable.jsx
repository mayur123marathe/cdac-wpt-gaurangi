export default function MovieTable({ movies }) {
  return (
    <table border="1">
      <thead>
        <tr>
          <th>Movie Name</th>
          <th>Actor</th>
          <th>Release Date</th>
          <th>Formats</th>
          <th>State</th>
        </tr>
      </thead>
      <tbody>
        {movies.map((m, index) => (
          <tr key={index}>
            <td>{m.movieName}</td>
            <td>{m.actor}</td>
            <td>{m.releaseDate}</td>
            <td>{m.formats.join(", ")}</td>
            <td>{m.state}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
