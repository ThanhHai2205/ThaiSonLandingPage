import { Reveal, ext } from "./common.jsx";

export default function SectionHead({ num, section }) {
  return (
    <Reveal className="shead">
      <div className="num">{num}</div>
      <div>
        <h2><a href={section.url} {...ext}>{section.name}</a></h2>
        {section.lead && <p>{section.lead}</p>}
      </div>
    </Reveal>
  );
}
