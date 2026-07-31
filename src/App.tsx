import React from 'react'
import CountryTable from './components/CountryTable'
// @ts-ignore - CSS side-effect import is handled by the bundler
import './App.css'

function App() {
  return (
    <div className='app'>
      <h1>Country Information Table</h1>
      <CountryTable />
    </div>
  )
}

export default App
