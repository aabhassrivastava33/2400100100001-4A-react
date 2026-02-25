import Header from "./Header";
import StudentCard from "./StudentCard";
import Footer from "./Footer";

function App() {
  return (
    <div>
      <Header />

      <StudentCard name="Aabhas" age={20} course="React" />
      <StudentCard name="Aarush" age={20} course="Java" />

      <Footer />
    </div>
  );
}

export default App;