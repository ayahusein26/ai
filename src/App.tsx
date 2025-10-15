// src/App.tsx
import "./App.css";
import Banner from "./Component/Banner";
import Header from "./Component/Header";
import About from "./Component/About";
import Service from "./Component/Service";
import Contact from "./Component/Contact";

function App() {
  return (
    <div className="App">
      <Header />
      <Banner />
      <About />
      <Service />
      <Contact />
    </div>
  );
}

export default App;
