import { useReducer } from "react";

const initialScore = [
  {
    id: 1,
    name: "Ram",
    score: 0
  },
  {
    id: 2,
    name: "Sally",
    score: 0,
  },
]

const reducer = (state, action) => {
  switch (action.type) {
    case "INCREASE": return state.map((player) => {
      if (player.id === action.id) {
        return { ...player, score: player.score + 1 }
      } else {
        return player;
      }
    })
    case "DECREASE": return state.map((player) => {
      if (player.id === action.id) {
        return { ...player, score: player.score - 1 }
      } else {
        return player;
      }
    })
    default: return state;
  }
}

export default function UsereducerHook() {

  const [score, dispatch] = useReducer(reducer, initialScore);

  const handleIncrease = (player) => {
    dispatch({ type: "INCREASE", id: player.id });
  };

  const handleDecrease = (player) => {
    dispatch({ type: "DECREASE", id: player.id });
  };

  return (
    <>

      {
        score.map((player) => (
          <div>
            <label htmlFor="">{player.name} : {player.score}</label>
            <br />
            <button onClick={() => handleIncrease(player)}>increase score</button>
            <button onClick={() => handleDecrease(player)}>decrease score</button>
          </div>
        ))
      }
    </>
  )
}