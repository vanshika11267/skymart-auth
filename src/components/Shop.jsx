import React, { useContext, useEffect, useState } from 'react'
import axios from 'axios'
import { Mystore } from '../contextapi/Auth'

const Shop = () => {
    let { setProductcard, productcard } = useContext(Mystore)

    let api = async () => {
        try {
            let res = await axios.get('https://dummyjson.com/products')
            console.log(res.data.products)
            setProductcard(res.data.products)
        } catch (error) {
            console.log(error)
        }
    }

    useEffect(() => {
        api()
    }, [])

        return (
            <div>
                <div className='px-15'>
                    <h1 className='text-4xl font-semibold pt-25'>All Products</h1>
                    <p className='text-gray-500 font-semibold'>50 products found</p>
                    <div className='border h-20 flex items-center gap-5 mt-10 px-5 rounded-2xl'>
                        <input type="text" placeholder='search products' className='border w-250 p-2 rounded-2xl border-gray-500 focus:border-line-none focus:border-lime-400'/>
                        <input type="text" placeholder='All category' className='border p-2 rounded-2xl border-gray-500 focus:outline-none focus:border-lime-400' />
                        <input type="text" placeholder='featured' className='border p-2 rounded-2xl border-gray-500 focus:outline-none focus:border-lime-400' />
                    </div>
                </div>
                <div className='flex flex-wrap justify-center gap-5 mt-10'>
                    {
                      productcard.map((elem) => {
                        return <div className='flex'>
                          <div className='border w-70 rounded-2xl'>
                            <div className='bg-white rounded-t-2xl pt-3 pl-3'>
                              <h1 className='bg-gray-900 text-white rounded-2xl w-30 text-center py-1'>{elem.category}</h1>
                              <div className='flex items-center justify-center'>
                                <img className='h-40 w-50 bg-amber-300 object-cover my-8' src={elem.thumbnail} alt="" />
                              </div>
                            </div>
                            <h1 className='pl-3 pt-2 text-gray-400'>{elem.category}</h1>
                            <h1 className='pl-3 pt-2'>{elem.title}</h1>
                            <h1 className='pl-3 pt-2'>★★★★★ {elem.rating}</h1> <br /> <hr /> <hr /> <br />
                            <div className='flex justify-between pb-5 px-3'>
                              <h1 className='pl-3 text-amber-300'>${elem.price}</h1>
                              <button className='bg-amber-300 text-black px-2 rounded-2xl py-2'>🛒Add</button>
                            </div>
                          </div>
                        </div> 
                      })
                    }
                    </div> <br />  <br />  <br />  <br />  <br /> <hr /> <hr />
                      <h1 className='text-2xl text-center pt-10 text-lime-300'>SkyMart</h1>
                      <p className='text-center pt-2 text-gray-400'>©️ 2025 SkyMart Built with React + Redux + TanStack Query</p>
            </div>
        )
    }

    export default Shop