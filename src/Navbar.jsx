import React from 'react'
import ThemeToggle from './ThemeToggle'

const Navbar = () => {
    return (
        <header className='navbar'>
            <h1 className='logo'>🐾 Animal Gallery</h1>
            <ThemeToggle />
        </header>
    )
}

export default Navbar

