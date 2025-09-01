import { createContext, useContext, useEffect, useState } from "react";

const AppContext = createContext()

const getInitialDarkMode = () => {
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches
    const storedDarkMode = localStorage.getItem('dark-theme')
    if (storedDarkMode === null) {
        return prefersDark
    }
    console.log(storedDarkMode);
    return storedDarkMode === 'true'

}

export const AppProvider = ({ children }) => {
    const [isDarkTheme, setIsDarkTheme] = useState(getInitialDarkMode())

    const [searchTerm, setSearchTerm] = useState('dog') // untuk feature pencarian

    const toggleDarkTheme = () => {
        const newDarkTheme = !isDarkTheme
        setIsDarkTheme(newDarkTheme)
        // localStorage.setItem('dark-theme', newDarkTheme)
        // document.body.classList.toggle('dark-theme', newDarkTheme);
        // console.log('Body classes:', document.body.classList);
    }

    useEffect(() => {
        document.body.classList.toggle('dark-theme', isDarkTheme)
    }, [isDarkTheme])

    return (
        <AppContext.Provider value={{ isDarkTheme, toggleDarkTheme, searchTerm, setSearchTerm }}>
            {children}
        </AppContext.Provider>
    )
}

export const useGlobalContext = () => useContext(AppContext)