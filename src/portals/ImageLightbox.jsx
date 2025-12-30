import { useState } from "react";
import ReactDOM from "react-dom";
import { portalRoot } from "../portalRoot";

export default function ImageLightbox() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <img
        src="https://via.placeholder.com/100"
        onClick={() => setOpen(true)}
      />

      {open &&
        ReactDOM.createPortal(
          <div className="overlay" onClick={() => setOpen(false)}>
            <img src="https://via.placeholder.com/600" />
          </div>,
          portalRoot
        )}
    </>
  );
}
