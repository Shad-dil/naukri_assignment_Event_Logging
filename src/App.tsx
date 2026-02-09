import { ToastContainer } from "react-toastify";
import "./App.css";
import { Button } from "./components/ui/button";
import Index from "./pages";

function App() {
  return (
    <>
      <Index />
      <ToastContainer />
    </>
  );
}

export default App;
