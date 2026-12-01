import { Reveal, ext, order } from "./common.jsx";

export default function SectionHead({ num, section }) {
  return (
    <Reveal className="shead stg">
      <div className="num" style={order(0)}>{num}</div>
      <div style={order(1)}>
        <h2><a href={section.url} {...ext}>{section.name}</a></h2>
        {section.lead && <p>{section.lead}</p>}
      </div>
    </Reveal>
  );
}
