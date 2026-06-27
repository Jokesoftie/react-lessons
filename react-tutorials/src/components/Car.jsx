import React from "react";

export default function Car({ data }) {
  return (
    <p>
      This is {data.brand}, it is {data.year} model, and it is {data.color}
    </p>
  );
}
