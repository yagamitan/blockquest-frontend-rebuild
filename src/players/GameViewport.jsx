import { createPortal } from "react-dom";
import "./game-viewport.css";

export default function GameViewport({ children }) {
  return createPortal(<div className="bq-game-viewport">{children}</div>, document.body);
}
