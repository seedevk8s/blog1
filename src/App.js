import './App.css';
import Header from './components/Header';
import Slider from './components/Slider';
import Main from './components/Main';
import Footer from './components/Footer';
import Footer2 from './components/Footer2';
function App() {
  return (
    <>
     <Header/>
     <Slider style={{width:"100%", color:"white", height:"200px", backgroundColor:"gold"}}></Slider>
     <Main > </Main>
     <Footer></Footer>
     <Footer2/>
    </>
  );
}

export default App;

