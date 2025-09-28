import './App.css'
import Navbar from './components/Navbar/Navbar'
import Banner from './components/Banner/Banner'
import Footer from './components/Footer/Footer'
import { useState } from 'react'

function App() {
  const [inProgress, setInProgress] = useState(0);
  const [resolved, setResolved] = useState(0);
  
  return (
    <>
      <Navbar></Navbar>
      <Banner inProgress={inProgress} resolved={resolved}></Banner>

      
      <Footer></Footer>
    </>
  )
}

export default App
