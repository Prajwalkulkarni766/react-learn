import { useState } from "react";

export default function Hooks() {

  const [number, setNumber] = useState(0);

  return (
    <>
      {number}
      <button onClick={() => setNumber((num) => num + 1)}>increment</button>
      <button onClick={() => setNumber((num) => num - 1)}>decrement</button>
    </>
  )
}