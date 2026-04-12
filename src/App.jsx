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
import { Routes, Route } from "react-router-dom";

function App() {

  const [user, setUser] = useState([]);

  return (
    <div className='App'>

      {/* See the home page, along with the header and footer by default. See the header and footer regardless of the route path */}
      <Header user={user} setUser={setUser} />
      <Routes>
        <Route path="/about" element={<About />} />
        <Route path="/admin"  element={<Admin />} />
        <Route path="/create" element={<Create />} />
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login user={user} setUser={setUser} />} />
        <Route path="/signup" element={<Signup user={user} setUser={setUser} />} />
        <Route path="/update" element={<Update />} />
      </Routes>
      <Footer />
    </div>
  )
}

export default App;
