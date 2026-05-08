import Cursor from "./components/Cursor";
import Scene from "./components/Scene";
import Overlay from "./components/Overlay";

function App() {
  return (
    <div className="relative font-sans text-white bg-[#050505] min-h-screen">
      <Cursor />
      <Scene />
      <Overlay />
    </div>
  );
}

export default App;
