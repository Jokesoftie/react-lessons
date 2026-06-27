import React from "react";
import Faculty from "./Faculty";
import Office from "./Office";

export default function School({ data }) {
  return (
    <div>
      <Faculty a={data} />
      <Office b={data} />
    </div>
  );
}
