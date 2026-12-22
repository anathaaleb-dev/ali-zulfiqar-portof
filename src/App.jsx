import Loader from "./components/Loader";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import About from "./sections/About";
import Works from "./sections/Works";
import Skills from "./sections/Skills";
import Contact from "./sections/Contact";
import useLoader from "./hooks/useLoader";

function App() {
  const loading = useLoader();

  return (
    <>
      <Loader loading={loading} />
      <Navbar />

      <main>
        <About />
        <Works />
        <Skills />
        <Contact />
      </main>

      <Footer />
    </>
  );
}

export default App;
