import { useMemo, useState } from "react";

const expensiveFunction = (num) => {
  for (let i = 0; i < 1000000000; i++) { }
  return num * 2;
}

export function WithoutUsememohook() {

  const [count, setCount] = useState(0);
  const calculation = expensiveFunction(count);

  return (
    <>
      <h1>without use memo hook</h1>

      <h4>count: {count}</h4>
      <h2>Expensive Calculation {calculation}</h2>

      <button onClick={() => setCount((prev) => prev + 1)}>increment</button>
      <button onClick={() => setCount((prev) => prev - 1)}>decrement</button>
    </>

  )
}

export function WithUsememohook() {
  const [count, setCount] = useState(0);
  const calculation = useMemo(() => expensiveFunction(count), [count]);

  return (
    <>
      <h1>with use memo hook</h1>

      <h4>count: {count}</h4>
      <h2>Expensive Calculation {calculation}</h2>

      <button onClick={() => setCount((prev) => prev + 1)}>increment</button>
      <button onClick={() => setCount((prev) => prev - 1)}>decrement</button>
    </>
  )
}