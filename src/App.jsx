import Header from "./components/Header.jsx";
import Hero from "./components/Hero.jsx";
import LoiSong from "./components/LoiSong.jsx";
import MonNgon from "./components/MonNgon.jsx";
import TraiNghiem from "./components/TraiNghiem.jsx";
import Footer from "./components/Footer.jsx";
import ToTop from "./components/ToTop.jsx";

export default function App() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <LoiSong />
        <MonNgon />
        <TraiNghiem />
      </main>
      <Footer />
      <ToTop />
    </>
  );
}
