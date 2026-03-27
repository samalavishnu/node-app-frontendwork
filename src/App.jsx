import { useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "./assets/vite.svg";
import heroImg from "./assets/hero.png";
import Home from "./components/Home";
import Header from "./components/Header";
import Footer from "./components/Footer";
import "./App.css";
function App() {
  const [count, setCount] = useState(0);
  return (
    <div>
      <Header />
      <Home />
      <Footer/>
    </div>
  );
}
export default App;
