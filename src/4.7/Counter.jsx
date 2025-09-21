// component
import { useSelector, useDispatch } from "react-redux";
import { increment, decrement } from "./slice";

export default function Counter() {

  const count = useSelector(state => state.counter.value);
  const dispatch = useDispatch();

  const incrementValue = () => {
    dispatch(increment());
  }

  const decrementValue = () => {
    dispatch(decrement());
  }

  return (
    <>
      <h1>Count: {count}</h1>

      <button onClick={incrementValue}>increment</button>
      <button onClick={decrementValue}>decrement</button>
    </>
  )

}