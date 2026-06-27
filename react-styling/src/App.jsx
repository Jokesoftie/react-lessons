import Intro from "./components/Intro";
import ProfileImage from "./components/ProfileImage";
import Skills from "./components/Skills";

export default function App() {
  return (
    <div className="app">
      <ProfileImage />
      <Intro />
      <Skills />
    </div>
  );
}
