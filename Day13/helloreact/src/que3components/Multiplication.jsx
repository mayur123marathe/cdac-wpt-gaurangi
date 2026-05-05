import { useState } from "react";

export default function Multiplication() {
  const [result, setResult] = useState(0);

  function submitForm(e) {
    e.preventDefault();
    const num1 = Number(e.target.num1.value);
    const num2 = Number(e.target.num2.value);
    setResult(num1 * num2);
  }

  return (
    <div>
      <h3>Multiplication</h3>
      <form onSubmit={submitForm}>
        <input placeholder="Num 1" name="num1" type="number" required />
        <input placeholder="Num 2" name="num2" type="number" required />
        <button type="submit">Multiply</button>
      </form>
      <p>{result}</p>
    </div>
  );
}
