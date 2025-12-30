import ReactDOM from "react-dom";
import { portalRoot } from "../portalRoot";

export default function BasicPortal() {
  return ReactDOM.createPortal(
    <div className="portal-box">Basic Portal Content</div>,
    portalRoot
  );
}
