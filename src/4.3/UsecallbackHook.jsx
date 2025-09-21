import { useState, useCallback, memo } from "react";

function WithoutUseCallbackHookButton({ text, func }) {
  console.log(`Rendering Button: ${text}`);
  return (
    <button onClick={func}>{text}</button>
  )
}

const WithUseCallbackHookButton = memo(function ({ text, func }) {
  console.log(`Rendering Button: ${text}`);
  return (
    <button onClick={func}>{text}</button>
  )
});

// here when we click on button it is rendered again and again to stop this we use, useCallback hook
export function WithoutUseCallbackHook() {

  const [count, setCount] = useState(0);

  const increment = () => {
    setCount(count + 1);
  }

  const decrement = () => {
    setCount(count - 1);
  }

  return (
    <>
      <h1>without use call back hook</h1>

      <h2>{count}</h2>

      <WithoutUseCallbackHookButton text={"increment"} func={increment} />
      <WithoutUseCallbackHookButton text={"decrement"} func={decrement} />
    </>
  )
}

export function WithUseCallbackHook() {

  const [count, setCount] = useState(0);

  const increment = useCallback(() => {
    setCount(prev => prev + 1);
  }, []);

  const decrement = useCallback(() => {
    setCount(prev => prev - 1);
  }, []);

  return (
    <>
      <h1>with use call back hook</h1>

      <h2>{count}</h2>

      <WithUseCallbackHookButton text={"increment"} func={increment} />
      <WithUseCallbackHookButton text={"decrement"} func={decrement} />
    </>
  )
}