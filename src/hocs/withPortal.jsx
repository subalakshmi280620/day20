import ReactDOM from "react-dom";
import { portalRoot } from "../portalRoot";

const withPortal = (Component) => (props) =>
  ReactDOM.createPortal(<Component {...props} />, portalRoot);

export default withPortal;
