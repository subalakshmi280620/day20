import ReactDOM from "react-dom";
import { portalRoot } from "../portalRoot";

export default function MultiplePortals() {
  return (
    <>
      {ReactDOM.createPortal(<div className="box">Portal One</div>, portalRoot)}
      {ReactDOM.createPortal(<div className="box">Portal Two</div>, portalRoot)}
    </>
  );
}
