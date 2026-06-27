import React from "react";

export default function Login({ details }) {
  return (
    <div>
      <p>
        {details.name}, your login details is {details.email}
      </p>
    </div>
  );
}
