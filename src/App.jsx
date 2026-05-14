import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import Header from './components/Header'
import Footer from './components/Footer'
import Sidebar from './components/Sidebar'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <div className='min-h-screen flex flex-col'>
        <Header titulo="Mi primera APP v2" />
        <main className='grow container mx-auto bg-white p-8 shadow-lg'>
          <div className='bg-white p-8 shadow-lg'>
            <p className='text-gray-600'>Mostrar espacio</p>
          </div>
          <Sidebar />
        </main>
        <Footer />
      </div>
    </>
  );
};

export default App
