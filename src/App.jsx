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

function App() {

  return (
    <div className='App'>
      <Header />
      <About />
      <Admin />
      <Create />
      <Home />
      <Login />
      <Signup />
      <Update />
      <Footer />
    </div>
  )
}

export default App;
