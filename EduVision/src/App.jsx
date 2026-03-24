import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import WhyChoose from "./components/WhyChoose";
import ContactForm from "./components/ContactForm";
import Footer from "./components/Footer";
import DataPage from "./components/DataPage";

function App() {
  return (
    <Router>
      <Navbar />
      <Routes>
        <Route
          path="/"
          element={
            <>
              <h1 className="center">
                Join the Movement to Shape Every Child’s Future
              </h1>
              <h2 className="centere">
                We’re bridging the gap between those who care and those who need help.
                Whether you’re a teacher, parent, donor or student your support matters.
              </h2>
              <WhyChoose />
              <div className="container">
                <ContactForm />
              </div>
            </>
          }
        />
        <Route path="/data" element={<DataPage />} />
      </Routes>
      <Footer />
    </Router>
  );
}

export default App;