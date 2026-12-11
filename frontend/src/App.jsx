import Navbar from "./components/Navbar.jsx";
import SearchBar from "./components/Searchbar.jsx";
import "./App.css";

function App() {
  return (
    <div className="app">
      <Navbar />
      <main className="main" id="home">
        <h1>Research Paper Recommendation Tool</h1>
        <p>
          Discover research papers and professors that match your academic
          interests.
        </p>
        <SearchBar />
      </main>
    </div>
  );
}

export default App;
