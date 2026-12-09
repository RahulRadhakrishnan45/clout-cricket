import { Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar/Navbar'
import Home from './pages/Home/Home'
import Footer from './components/Footer/Footer'
import OurStory from './pages/OurStory/OurStory'
import ScrollToTop from './components/ScrollToTop'
import Shop from './pages/Shop/Shop'

const App = () => {
  return (
    <>
      <ScrollToTop />

      <Navbar />
      
      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/about-us' element={<OurStory />} />
        <Route path='/shop' element={<Shop />} />
      </Routes>
      
      <Footer />
    </>
  )
}

export default App