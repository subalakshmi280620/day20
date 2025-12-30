import { useState } from "react";
import ReactDOM from "react-dom";
import { portalRoot } from "../portalRoot";

export default function ConfirmDialog() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <button onClick={() => setOpen(true)}>Delete</button>
      {open &&
        ReactDOM.createPortal(
          <div className="modal">
            <p>Are you sure?</p>
            <button onClick={() => alert("Confirmed")}>Yes</button>
            <button onClick={() => setOpen(false)}>No</button>
          </div>,
          portalRoot
        )}
    </>
  );
}
