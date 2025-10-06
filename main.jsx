import React from "react";
import ReactDOM from "react-dom/client";
import GameWrapper from "./components/GameWrapper.jsx";
import ConcentrationGridGame from "./components/ConcentrationGridGame.jsx";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <GameWrapper taskId="concentration-grid-v1">
      <ConcentrationGridGame />
    </GameWrapper>
  </React.StrictMode>
);
