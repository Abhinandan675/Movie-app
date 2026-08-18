import React from 'react'

const Search = ({searchterm , setSearchterm}) => {
  return (
    <div className='search'>
        <div>
            <img src='search.svg' alt='search icon' />
            <input
            type='text'
            placeholder='search through thousands of movies'
            value={searchterm}
            onChange={(event)=>setSearchterm(event.target.value)}
            />
            console.log(searchterm)
        </div>
    </div>
  )
}

export default Search