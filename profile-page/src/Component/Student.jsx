import React from "react";

export default function Student({ s }) {
  return (
    <div>
      <p>
        Your profile are {s.name} and {s.level}
      </p>
    </div>
  );
}
