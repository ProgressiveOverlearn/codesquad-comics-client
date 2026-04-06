// Data

// Importing components
import Header from './shared/header';
import About from './components/about';
import Admin from './components/admin';
import Create from './components/create';
import Home from './components/home';
import Login from './components/login';
import Signup from './components/signup';
import Update from './components/update';
import Footer from './shared/footer';
// import reactLogo from './assets/react.svg'
// import viteLogo from './assets/vite.svg'
// import heroImg from './assets/hero.png'
// import './App.css'

// Importing libraries
import { useState } from 'react';

function App() {

  const [user, setUser] = useState([]);

  return (
    <div className='App'>
      <Header user={user} setUser={setUser}/>
      <About />
      <Admin />
      <Create />
      <Home />
      <Login user={user} setUser={setUser}/>
      <Signup user={user} setUser={setUser}/>
      <Update />
      <Footer />
    </div>
  )
}

export default App;
