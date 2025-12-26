import { StudentProvider } from "./Context/StudentContext";
import Nav from "./components/Nav";
import Home from "./components/Home";
import Footer from "./components/Footer";
function App() {
  return (
    <StudentProvider>
      <Nav />
      <Home />
      <Footer/>
    </StudentProvider>

  );
}

export default App;
