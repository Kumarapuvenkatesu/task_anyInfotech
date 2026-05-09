import Header from './components/Header';
import PropertyDetail from "./components/PropertyDetail";
import Overview from './components/Overview';
import Footer from './components/Footer';
import Reviews from './components/Reviews';
import PropertySection from './components/PropertySection';
import './App.css';

function App() {
  return (
    <div className="App">
      <Header />
      <PropertyDetail />
      <Overview />
      <Reviews />
      <PropertySection />
      <Footer />
    </div>
  );
}

export default App;
