import React from 'react'
import { MoonLoader } from 'react-spinners'

const Loader = () => {
  return (
    <div className='flex justify-center items-center flex-col w-screen h-screen  '>
      <MoonLoader color='#59c01c' />
    </div>
  )
}

export default Loader
