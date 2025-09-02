import React, { useReducer } from "react";

type Action = { type: "INCREMENT" } | { type: "DECREMENT" };

const counterReducer = (state: number, action: Action): number => {
  switch (action.type) {
    case "INCREMENT":
      return state + 1;
    case "DECREMENT":
      return state - 1;
    default:
      return state;
  }
};

export default function Counter() {
  const [count, dispatch] = useReducer(counterReducer, 0);

  return (
    <div>
      <h2>Số đếm: {count}</h2>
      <div>
        <button onClick={() => dispatch({ type: "INCREMENT" })}>Tăng</button>
        <button onClick={() => dispatch({ type: "DECREMENT" })}>Giảm</button>
      </div>
    </div>
  );
}
