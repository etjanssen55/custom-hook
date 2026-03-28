import { useState } from 'react'
import './App.css'
import Modal from './components/Modal.jsx'
import OnlineStatus from './components/OnlineStatus.jsx'

function App() {
  return (
  <>
    <OnlineStatus />
    <Modal />
  </>
  )
}

export default App
