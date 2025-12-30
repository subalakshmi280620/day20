import { useState } from "react";
import ReactDOM from "react-dom";
import { portalRoot } from "../portalRoot";

export default function AnimatedPortal() {
  const [show, setShow] = useState(false);

  return (
    <>
      <button onClick={() => setShow(!show)}>Toggle Animation</button>
      {show &&
        ReactDOM.createPortal(
          <div className="fade-in">Animated Portal</div>,
          portalRoot
        )}
    </>
  );
}
