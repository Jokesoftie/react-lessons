import React, { useState } from "react";

export default function Toggle() {
  const [showMessage, setShowMessage] = useState(false);

  return (
    <div>
      {showMessage && <p>Hello there!</p>}
      <button onClick={() => setShowMessage(!showMessage)}>Show message</button>
    </div>
  );
}
