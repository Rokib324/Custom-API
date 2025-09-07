import React, { useState, useEffect } from 'react'
import axios from 'axios'

const App = () => {
const [ products, error, loading ] = customReactQuery('/api/products')

if(error){
  return (
    <div className='h-screen flex flex-col items-center justify-center'>
      <h1 className='text-6xl font-bold text-center text-red-500 flex items-center justify-center'>Error fetching data</h1>
    </div>
  )
}

if (loading){
  return (
    <div className='h-screen flex flex-col items-center justify-center'>
      <h1 className='text-6xl font-bold text-center text-blue-500 flex items-center justify-center'>Loading...</h1>
    </div>
  )
}
  return (
    <div className='h-screen flex flex-col items-center justify-center'>
      <h1 className='text-6xl font-bold text-center text-blue-500 flex items-center justify-center'>Making a new Api and fetching data from it</h1>
      <input type="text" placeholder='Search products' className='w-full max-w-md p-2 rounded-md border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500 mt-4' />
      <h2 className='text-2xl font-bold text-center text-green-500 mt-4'>Number of products: {products.length > 0 ? products.length : 'No products found'}</h2>
    </div>
  )
}

export default App

const customReactQuery = (urlPath) => {
  const [products, setProducts] = useState([])
  const [error, setError] = useState(false)
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    (async () => {
      try {
        setLoading(true)
        setError(false)
        const response = await axios.get(urlPath)
        console.log(response.data);
        setProducts(response.data);
        setLoading(false)
      } catch (error) {
        setError(true)
        setLoading(false)
      }
    })()
  }, [])

  return [products, error, loading] 
}