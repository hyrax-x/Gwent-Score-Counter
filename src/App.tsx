import { useState } from "react";
import "./App.css";
import SectionOpponentView from "./components/SectionOpponentView.tsx";
import { InnerTextShadowSvg } from "./components/InnerTextShadowSvg.tsx";

function App() {
  const [opponentView, setOpponentView] = useState(true);

  return (
    <>
      <main className="app-shell">
        <SectionOpponentView
          opponentView={opponentView}
          scoreTotal={52}
          scoreMelee={24}
          scoreRange={18}
          scoreSiege={10}
        />
        <h1 className="txt-title">Gwent</h1>
        <button
          className={opponentView ? "toggle active" : "toggle"}
          onClick={() => setOpponentView((value) => !value)}
        >
          Opponent View
          {/* <Icon name={opponentView ? "checked" : "unchecked"} /> */}
        </button>
      </main>

      <InnerTextShadowSvg />
    </>
  );
}

export default App;
