export default function FruitList({ fruit }) {
  return (
    <ul>
      {fruit.map((fruit, index) => (
        <li key={index}>{fruit}</li>
      ))}
    </ul>
  );
}
