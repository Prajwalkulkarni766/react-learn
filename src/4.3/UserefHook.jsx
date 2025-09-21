import { useEffect, useRef, useState } from "react";

export default function UserefHook() {

  const [inputValue, setInputValue] = useState("");
  const count = useRef(0);

  useEffect(() => {
    count.current = count.current + 1;
  });


  const inputValue2 = useRef("");
  useEffect(() => {
    count.current = count.current + 1;
  });

  return (
    <>
      <h1>without ref</h1>
      <p>Type in the input field:</p>
      <input
        type="text"
        value={inputValue}
        onChange={(e) => setInputValue(e.target.value)}
      />
      <h3>Render Count: {count.current}</h3>

      <h1>with ref</h1>
      <input
        type="text"
        onChange={(e) => (inputValue2.current = e.target.value)}
      />
    </>
  );
}