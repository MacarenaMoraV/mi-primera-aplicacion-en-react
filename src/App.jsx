
import { useState } from 'react'
import './App.css'
import Card from './Card'

function App() {
  const [darkMode, setDarkMode] = useState(false)

  return (
    <main className={darkMode ? 'app dark' : 'app light'}>
      <Card />

      <button
        type="button"
        onClick={() => setDarkMode(!darkMode)}
      >
        {darkMode ? (
          <>
            <img src="/icons/sol.svg" alt="Sol" />
            Activar modo claro
          </>
        ) : (
          <>
            <img src="/icons/luna.svg" alt="Luna" />
            Activar modo oscuro
          </>
        )}
      </button>
    </main>
  )
}

export default App
