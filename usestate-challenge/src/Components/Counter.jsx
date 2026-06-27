import React, { useState } from "react";

export default function Counter() {
  const [count, setCount] = useState(0);

  function increaseCount() {
    if (count < 10) {
      setCount(count + 1);
    }
  }

  function decreaseCount() {
    if (count > 0) {
      setCount(count - 1);
    }
  }

  return (
    <div>
      <h1>{count}</h1>
      <div>
        <button onClick={() => decreaseCount()}>-</button>
        <button onClick={() => increaseCount()}>+</button>
      </div>
    </div>
  );
}
