import { useState } from "react";

export default function TestingCounter() {

  const [count, setCount] = useState(0);

  return (
    <>
      <h1>Count: {count}</h1>

      <button name="increment" onClick={() => setCount((prev) => prev + 1)}>increment</button>
      <button name="decrement" onClick={() => setCount((prev) => prev - 1)}>decrement</button>
    </>
  )
}