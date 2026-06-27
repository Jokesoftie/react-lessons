import React from "react";

export default function Person(msg) {
  return (
    <h1>
      Hello! my name is {msg.name} and i was born in the year {msg.year}, i am{" "}
      {msg.age} years old,and my favorite color is {msg.color}
    </h1>
  );
}
