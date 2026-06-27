import React from "react";
import ProfileImage from "./components/ProfileImage";
import Intro from "./components/Intro";
import Action from "./components/Action";

export default function App() {
  return (
    <div className="app">
      <ProfileImage />
      <div className="intro">
        <Intro />
        <Action />
      </div>
    </div>
  );
}
