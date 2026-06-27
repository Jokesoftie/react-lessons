import Dashboard from "./Component/Dashboard";
import Login from "./Component/Login";
import School from "./Component/School";

const profile = {
  name: "Joke",
  email: "joke22@gmail.com",
};
const person = {
  name: "Elena",
  level: 200,
};
export default function App() {
  return (
    <div>
      <Login details={profile} />
      <Dashboard info={profile} />
      <School data={person} />
    </div>
  );
}
