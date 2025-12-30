import ReactDOM from "react-dom";
import { portalRoot } from "../portalRoot";

export default function NestedPortal() {
  return ReactDOM.createPortal(
    <div className="modal">
      Parent Portal
      {ReactDOM.createPortal(
        <div className="nested">Nested Portal</div>,
        portalRoot
      )}
    </div>,
    portalRoot
  );
}
