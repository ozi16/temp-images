import React from 'react'
import ThemeToggle from './ThemeToggle'
import { useGlobalContext } from './context'

const SearchForm = () => {
    const { setSearchTerm } = useGlobalContext()
    const handleSubmit = (e) => {
        e.preventDefault();
        const searchValue = e.target.elements.search.value;
        if (!searchValue) return
        setSearchTerm(searchValue)

    }
    return (
        <section className='hero'>
            <h2>Find Your Favorite Animal Photos</h2>
            <p>Search high-quality animal images powered by Unsplash 🦁🐦🐶</p>
            <div>
                <form className="search-box" onSubmit={handleSubmit} >
                    <input className='search-input' type="text" name='search' placeholder='Cat' />
                    <button type='submit'>Search</button>
                </form>
            </div>
        </section>
    )
}

export default SearchForm