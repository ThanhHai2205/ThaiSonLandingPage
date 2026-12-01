import { Reveal, link, order } from "./common.jsx";

export default function SectionHead({ num, section }) {
  return (
    <Reveal className="shead stg">
      <div className="num" style={order(0)}>{num}</div>
      <div style={order(1)}>
        <h2><a {...link(section.url)}>{section.name}</a></h2>
        {section.lead && <p>{section.lead}</p>}
      </div>
    </Reveal>
  );
}
