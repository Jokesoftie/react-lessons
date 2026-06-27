import { useState } from "react";

export default function Counter() {
  // data
  const [count, setCount] = useState(0);

  // logic
  function increaseCount() {
    if (count < 10) setCount(count + 1);
  }

  function decreaseCount() {
    if (count > 0) setCount(count - 1);
  }

  // JSX
  return (
    <div className="counter">
      <h1>{count}</h1>
      <button onClick={() => increaseCount()}>+</button>
      <button onClick={() => decreaseCount()}>-</button>
    </div>
  );
}
