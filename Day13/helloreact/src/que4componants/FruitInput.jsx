import { useState } from "react";
import FruitList from "./FruitList";

export function FruitInput() {
  const [inputValue, setInputValue] = useState("");
  const [fruitList, setFruitList] = useState([]);

  function handleSubmit(e) {
    e.preventDefault();
    if (inputValue.trim() !== "") {
      setFruitList([...fruitList, inputValue]);
      setInputValue("");
    }
  }

  return (
    <>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Enter fruit name"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
        />
        <button type="submit">Add Fruit</button>
      </form>
      <FruitList fruit={fruitList} />
    </>
  );
}
