import Hero from "./components/Hero";
import Navbar from "./components/Navbar";
import Intro from "./components/Intro";
import Highlights from "./components/Highlights";
import Colors from "./components/Colors";
import Footer from "./components/Footer";

function App() {
  return (
    <div>
      <Navbar />
      <Hero />
      <Intro />
      <Highlights />
      <Colors />
      <Footer />
    </div>
  );
}

export default App;
