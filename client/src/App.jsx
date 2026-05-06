import { useState } from 'react'
import './App.css'

function App() {
  const [msg, setMsg] = useState('')

  const callApi = async () => {
    const res = await fetch('/api/hello')
    const data = await res.json()
    setMsg(data.message)
  }

  return (
    <>
      <h1>Trae Fullstack</h1>
      <p>React + Vite / Express</p>
      <button onClick={callApi}>Call API</button>
      {msg && <p>Server: {msg}</p>}
    </>
  )
}

export default App
