import React, { useState } from "react";
import Counter from "./components/Counter";
import Form from "./components/Form";
import Login from "./components/Login";

export default function App() {
  return (
    <div>
      <Counter />
      <Form />
      <Login />
    </div>
  );
}
