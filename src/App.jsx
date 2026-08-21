import React, { useState } from 'react'
import Search from './components/Search'

const API_BASE_URL = 'https://www.omdbapi.com/';

const API_KEY = import.meta.env.VITE_TMDB_API_KEY;

const API_OPTIONS = {
  method: 'GET',
  headers: {
    accept: 'application/json',
    Authorization: `Bearer ${API_KEY}`
  }
}

const App = () => {
  const [searchTerm, setSearchTerm] = useState('');
  return (
    <main>
      <div className='pattern'/>
      <div className='wrapper'>
        <header>
          <img src="./hero.png" alt ="hero Banner"/>
          <h1>Find <span className='text-gradient'>Movies</span> You'll Enjoy Without the Hassle</h1>
        </header>

        <Search searchterm={searchTerm} setSearchterm={setSearchTerm}/>
        <h1>{searchTerm}</h1>

      </div>
    </main>
  )
}

export default App