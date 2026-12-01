import TS from "../data.js";
import { Img } from "./common.jsx";

export default function Hero() {
  return (
    <section className="hero" id="top">
      <div className="wrap">
        <div>
          <h1>Món ngon quê Việt</h1>
          <p className="lead">{TS.intro}</p>
          <div className="jump">
            {TS.sections.map((s, i) => (
              <a key={s.id} href={`#${s.id}`}><b>0{i + 1}</b>{s.name}</a>
            ))}
          </div>
        </div>
        <div className="collage">
          <figure className="field"><Img src={TS.heroes.field} alt="Đồng lúa" eager /></figure>
          <figure className="side-a"><Img src={TS.heroes.food} alt="" eager /></figure>
          <figure className="side-b"><Img src={TS.heroes.road} alt="" eager /></figure>
        </div>
      </div>
    </section>
  );
}
