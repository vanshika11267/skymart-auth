import React, { useContext } from 'react'
import { Mystore } from '../contextapi/Auth'

const Navbar = () => {

  let { setFlag } = useContext(Mystore)

  return (
    <div>
      <div className='flex justify-between items-center h-20 border px-15 w-full fixed bg-black'>
        
        <h1 className='text-3xl font-semibold'>
          Sky<span className='text-lime-400'>Mart</span>
        </h1>

        <div className='flex gap-10'>
          <h1
            className='cursor-pointer hover:text-lime-400'
            onClick={() => { setFlag(false) }}
          >
            Home
          </h1>

          <h1
            className='cursor-pointer hover:text-lime-400'
            onClick={() => { setFlag(true) }}
          >
            Shop
          </h1>

          <h1 className='cursor-pointer hover:text-lime-400'>
            About
          </h1>
        </div>

        <div className='flex gap-5 text-taupe-500'>
          <h1 className='border px-3 rounded-md'>user</h1>
          <h1 className='border px-3 rounded-md'>🛒</h1>
          <h1 className='border px-3 rounded-md'>Logout</h1>
        </div>

      </div>
    </div>
  )
}

export default Navbar