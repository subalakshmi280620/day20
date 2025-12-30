import { useState } from "react";
import ReactDOM from "react-dom";
import { portalRoot } from "../portalRoot";

export default function ModalPortal() {
  const [open, setOpen] = useState(false);

  return (
    <div onClick={() => alert("Parent Clicked!")}>
      <button onClick={() => setOpen(true)}>Open Modal</button>

      {open &&
        ReactDOM.createPortal(
          <div className="overlay" onClick={() => setOpen(false)}>
            <div className="modal" onClick={(e) => e.stopPropagation()}>
              <h3>Modal Portal</h3>
              <button onClick={() => setOpen(false)}>Close</button>
            </div>
          </div>,
          portalRoot
        )}
    </div>
  );
}
