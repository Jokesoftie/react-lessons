import Skill from "./Skill";

export default function Skills() {
  return (
    <div className="skills">
      <h3>Skills</h3>

      <ul>
        <Skill name="HTML" emoji="😂" level={100} />
        <Skill name="CSS" emoji="😊" level={100} />
        <Skill name="Javascript" emoji="😘" level={50} />
        <Skill name="React" emoji="😒" level={15} />
        <Skill name="Adobe" emoji="💕" level={100} />
        <Skill name="Tailwindcss" emoji="👌" level={100} />
      </ul>
    </div>
  );
}
