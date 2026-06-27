import Person from "./components/Person";
import Student from "./components/Student";
import Employee from "./components/Employee";
import Car from "./components/Car";
import Company from "./components/Company";

const car = {
  brand: "Jetour",
  year: 2027,
  color: "black",
};

const company = {
  name: "Github",
  year: 2000,
  noemployee: 1000,
  level: 5,
  licensed: true,
  genre: "Tech",

}
export default function App() {
  return (
    <>
      <h1>website</h1>
      <Person name="cyndy" age={19} color="red" year={2026} />
      <Person name="Mercy" age={22} color="pink" year={2024} />
      <Student firstname="John" lastname="Peter" dept="Computer Science" />
      <Employee name="Elena" age={21} level="Senior Dev" id={2} />
      <Car data={car} />
      <Company data = {company} />
    </>
  );
}
