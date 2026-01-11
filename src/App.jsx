import React from 'react'
import {Routes,Route} from 'react-router-dom'
import Navbar from './components/Navbar'
import HomePage from './pages/Home'
import ProductPage from './pages/Product'
import AboutPage from './pages/About'
// import Contact from './pages/Contact'
import ContactPage from './pages/Contact'
import Notfound from './pages/Notfound'
import RandomPage from './pages/Random'
const App = () => {
  return (
    <div className='text-2xl h-screen bg-black text-white flex items-center justify-evenly'>
        <Navbar />
        <Routes>
          <Route path='/' element={<HomePage />}/>
          <Route path='/:id' element={<Notfound />}/>
          <Route path='About' element={<AboutPage />}/>
          <Route path='/Product' element={<ProductPage/>}/>
          <Route path='/Product/:id' element={<RandomPage />}/>
          <Route path='/Contact/' element={<ContactPage />}/>
          {/* <Route path='*' element={<Notfound />} /> */}
        </Routes>
        <h2 className="text-9xl text-center font-bold
           bg-gradient-to-r from-purple-500 via-pink-500 to-red-500
           bg-clip-text text-transparent">Visit Site</h2>
    </div>
  )
}

export default App
