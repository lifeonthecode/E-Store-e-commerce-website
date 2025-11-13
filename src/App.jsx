import { BrowserRouter, Route, Routes } from 'react-router'
import Home from './Pages/Home/Home'
import Navbar from './Components/Navbar/Navbar'
import Footer from './Components/Footer/Footer'

function App() {

  return (
    <>
      <BrowserRouter>

        {/* NAVBAR COMPONENT  */}
        <Navbar/>

        <Routes>
          <Route path='/' element={<Home />} />
        </Routes>

        {/* FOOTER COMPONENT  */}
        <Footer/>

      </BrowserRouter>
    </>
  )
}

export default App
