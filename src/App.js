
import './App.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import Navbarr from "./components/Navbarr";
import Page from './components/Page';
import Footer from './components/Footer';
import ExampleCarouselImage from './components/ExampleCarouselImage';
import { Card } from 'react-bootstrap';
import Cards from './components/Cards'

function App() {
  return (
    <div>
     <Navbarr/>
     
     <Page/>
     <ExampleCarouselImage/>
     <Card/>
     <Footer/>
    
    </div>
  );
}

export default App;
