'use client';
import React from 'react'

const page = () => {
  return (
    <div className='h-screen w-screen bg-linear-to-tr from-amber-200 via-slate-600 to-slate-200 flex justify-start pl-6 items-center'>
        <div className='p-4 bg-emerald-300 flex justify-center items-center rounded-2xl '>
            <form className='text-black flex flex-col border border-b-blue-950 w-[20vw]  justify-around items-center h-[50vh]' action="">
                <input className='border border-cyan-900 p-2'  placeholder='Enter your Name' />
                <input className='p-2 border border-cyan-900' type="text" placeholder='Enter your Password' />
                <button className='border border-b-cyan-950 px-2 active:scale-90 duration-100 rounded-2xl active:bg-cyan-950 active:text-white py-1'>Login</button>
                <button className='border border-b-cyan-950 px-2 py-1'>Sign-up</button>
            </form>
        </div>
    </div>
  )
}

export default page