import React from 'react';

const Navbar = () => {
    return (
        <div className='bg-white'>
                <div className="navbar max-w-[1600px] mx-auto px-4">
                <div className="navbar-start">
                    <div className="dropdown">
                        <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"> <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h8m-8 6h16" /> </svg>
                        </div>
                        <ul tabIndex={0}
                            className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow">
                            <li><a href='/' className='hover:underline'>Home</a></li>
                            <li><a href='/' className='hover:underline'>FAQ</a></li>
                            <li><a href='/' className='hover:underline'>Changelog</a></li>
                            <li><a href='/' className='hover:underline'>Blog</a></li>
                            <li><a href='/' className='hover:underline'>Download</a></li>
                            <li><a href='/' className='hover:underline'>Contact</a></li>
                        </ul>
                    </div>
                
                    <a href='/' className="text-xl">
                        <h1 className='text-xl'>CS — Ticket System</h1>
                    </a>
                </div>
                <div className="navbar-end">
                    <div className="navbar-center hidden lg:flex">
                        <ul className="menu menu-horizontal px-1">
                            <li><a href='/' className='hover:underline'>Home</a></li>
                            <li><a href='/' className='hover:underline'>FAQ</a></li>
                            <li><a href='/' className='hover:underline'>Changelog</a></li>
                            <li><a href='/' className='hover:underline'>Blog</a></li>
                            <li><a href='/' className='hover:underline'>Download</a></li>
                            <li><a href='/' className='hover:underline'>Contact</a></li>
                        </ul>
                    </div>
                    <a className="btn text-white font-semibold text-base rounded-sm bg-gradient-to-r from-[#632EE3] from-0% to-[#9F62F2] to-100%">+ New Ticket</a>
                </div>
                </div>






                {/* <div className="flex-1">
                <a href='/' className="text-xl">
                    <h1 className='text-xl'>CS — Ticket System</h1>
                </a>
                </div>
                <div className="flex items=center">
                    <span className='mr-1'>availableBalance</span>
                    <span className='mr-1'> Coin</span>
                </div> */}
        </div>
    );
};

export default Navbar;