import React from 'react';
import './App.css';
import Navbar from './Components/Navbar';
import Main from './Components/Main';
import Footer from './Components/Footer';
// import HeroBanner from './Components/HeroBanner'; 



function App() {
  return (
    <div className="App">
      <Navbar />
      <Main />  
      <Footer />
      {/* <HeroBanner /> */}
   
      
    </div>
  );
}

export default App;
