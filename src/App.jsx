import BasicPortal from "./portals/BasicPortal";
import ModalPortal from "./portals/ModalPortal";
import TooltipPortal from "./portals/TooltipPortal";
import NestedPortal from "./portals/NestedPortal";
import FormPortal from "./portals/FormPortal";
import MultiplePortals from "./portals/MultiplePortals";
import AnimatedPortal from "./portals/AnimatedPortal";
import ImageLightbox from "./portals/ImageLightbox";

function App() {
  return (
    <div className="app">
      <h1>React Portals – Full Guide</h1>

      <BasicPortal />
      <ModalPortal />
      <TooltipPortal />
      <NestedPortal />
      <FormPortal />
      <MultiplePortals />
      <AnimatedPortal />
      <ImageLightbox />
    </div>
  );
}

export default App;