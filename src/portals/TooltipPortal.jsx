import { useState } from "react";
import ReactDOM from "react-dom";
import { portalRoot } from "../portalRoot";

export default function TooltipPortal() {
  const [show, setShow] = useState(false);

  return (
    <span
      onMouseEnter={() => setShow(true)}
      onMouseLeave={() => setShow(false)}
    >
      Hover me
      {show &&
        ReactDOM.createPortal(
          <div className="tooltip">Tooltip Text</div>,
          portalRoot
        )}
    </span>
  );
}
