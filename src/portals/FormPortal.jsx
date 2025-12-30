import ReactDOM from "react-dom";
import { portalRoot } from "../portalRoot";

export default function FormPortal() {
  const submitForm = (e) => {
    e.preventDefault();
    alert("Form Submitted");
  };

  return ReactDOM.createPortal(
    <form className="modal" onSubmit={submitForm}>
      <input placeholder="Name" />
      <button type="submit">Submit</button>
    </form>,
    portalRoot
  );
}
