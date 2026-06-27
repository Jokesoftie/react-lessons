import Settings from "./Settings";
import Welcome from "./Welcome";

export default function Dashboard({info}) {
  return (
    <div>
      <h1>dashboard components</h1>
      <Welcome x={info}/>
      <Settings y={info}/>
    </div>
  );
}
