import React from 'react'
import { BsFillMoonFill, BsFillSunFill } from 'react-icons/bs'
import { useGlobalContext } from './context'

const ThemeToggle = () => {
    const { isDarkTheme, toggleDarkTheme } = useGlobalContext()

    return (
        <section>
            <button className='dark-toggle' onClick={toggleDarkTheme}>
                {isDarkTheme ? (
                    <BsFillMoonFill />
                ) : (
                    <BsFillSunFill />
                )}
            </button>
        </section>
    )
}

export default ThemeToggle