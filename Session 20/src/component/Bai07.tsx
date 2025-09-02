import React, { useReducer } from "react";
import "../../styles/Bai07.css";

type Action = { type: "increment" } | { type: "decrement" };

const reducer = (state: number, action: Action) => {
  switch (action.type) {
    case "increment":
      return state + 1;
    case "decrement":
      return state - 1;
    default:
      return state;
  }
};

const Counter: React.FC = () => {
  const [count, dispatch] = useReducer(reducer, 0);

  return (
    <div className="counter-container">
      <h1 className="counter-title">Số đếm: {count}</h1>
      <div className="button-group">
        <button onClick={() => dispatch({ type: "increment" })}>Tăng</button>
        <button onClick={() => dispatch({ type: "decrement" })}>Giảm</button>
      </div>
    </div>
  );
};

export default Counter;
