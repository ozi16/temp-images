import { useQuery } from '@tanstack/react-query'
import axios from 'axios'
import React from 'react'
import { useGlobalContext } from './context'

const url = `https://api.unsplash.com/search/photos?client_id=${import.meta.env.VITE_API_KEY}`



const Gallery = () => {
    const { searchTerm } = useGlobalContext()

    const response = useQuery({
        queryKey: ['images', searchTerm],
        queryFn: async () => {
            const result = await axios.get(`${url}&query=${searchTerm}`)
            return result.data
        }
    })

    if (response.isLoading) {
        return (
            <div class="loading" id="loading">
                <div class="paw"></div>
                <p>Fetching animal images...</p>
            </div>

        )
    }

    if (response.isError) {
        <div className="no-results" id="noResults">
            <p>No animals found 🐾</p>
        </div>
    }

    const results = response.data.results

    if (results.length < 1) {
        return (
            <div className="no-results" id="noResults">
                <p>No animals found 🐾</p>
            </div>
        )
    }

    return (
        <section className='gallery'>

            {results.map((item) => {
                const url = item?.urls?.regular
                return (
                    <div className="card">
                        <img src={url} key={item.id} alt={item.alt_description} className='image' />
                    </div>
                )
            })}

        </section >
    )
}
export default Gallery