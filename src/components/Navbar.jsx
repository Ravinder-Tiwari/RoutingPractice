import React from 'react';
import { Link } from 'react-router-dom'
const Navbar = () => {
    return (
        <div className='w-screen h-15 py-10  flex items-center justify-between px-10 absolute top-1/60'>
            <div className='flex flex-col'>
                <h2>VIHAN</h2>
                <span className='text-sm'>SPREAD THE LIGHT</span>
            </div>

            <div className='flex gap-10 text-md items-center'>
                <Link to='/'>Home</Link>
                <Link to='/About'>About</Link>
                <Link to='/Product'>Product</Link>
                <Link to='/Contact'  className='py-1 px-2 bg-gradient-to-r from-purple-500 via-pink-500 to-red-500  rounded animate-bounce'>Contact</Link>
            </div>
        </div>
    );
};

export default Navbar;