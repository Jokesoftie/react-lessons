import { useState } from "react";

export default function Form() {
  const [name, setName] = useState("");
  const [showResult, setShowResult] = useState(false);
  return (
    <>
      <form
        onSubmit={(e) => {
          e.preventDefault();
          setShowResult(true);
        }}
      >
        <input
          type="text"
          placeholder="Enter your name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <button>Print</button>
      </form>
      {showResult ? <p>Your name is {name}</p> : ""}
    </>
  );
}
