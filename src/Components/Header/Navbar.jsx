import React from 'react';
import logo from '../../assets/logo.png'
import { useNavigate } from 'react-router';
const Navbar = ({active, setActive}) => {
const navigate = useNavigate();

const handleclicked = (name) =>{
    if(name === 'home'){
        navigate("/");
    }else if(name === 'bookings'){
        navigate("/bookings")
    }else if(name === 'blog'){
        navigate("/blog")
    }
}
    return (
        <div className='bg-[#0F0F0F15]'>
            <div className="navbar max-w-6xl mx-auto navbar-start flex items-center justify-between w-full lg:w-auto">
                <div className="navbar-start ml-10">
                    <div className="dropdown md:hidden lg:hidden">
                        <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
                            <img src={logo} alt="Logo" className="h-10 w-10" />
                        </div>
                        <ul
                            tabIndex={0}
                            className="menu menu-sm dropdown-content bg-white dark:bg-gray-800 rounded-box shadow-lg mt-3 w-52 z-50">
                            <li><a onClick={() => { setActive('home'); handleclicked('home'); }}>Home</a></li>
                            <li><a onClick={() => { setActive('bookings'); handleclicked('bookings'); }}>My-Bookings</a></li>
                            <li><a onClick={() => { setActive('blog'); handleclicked('blog'); }}>Blogs</a></li>
                            <li><a onClick={() => { setActive('contact'); handleclicked('contact'); }}>Contact Us</a></li>
                        </ul>
                    </div>
                    <div className='hidden md:flex items-center gap-2 ml-2 lg:ml-0'>
                        <img src={logo} alt="Logo" className="h-8 w-8 cursor-pointer"/>
                        <h2 className="plus-jakarta-sans-extrabold text-[#0F0F0F] cursor-pointer">Phudu</h2>
                    </div>
                </div>
                <div className="navbar-center hidden md:flex lg:flex ">
                    <ul className="flex items-center gap-5 text-[#0F0F0F95]">
                        <li><a className={`plus-jakarta-sans-medium items-center cursor-pointer ${active === 'home' ? 'text-black font-semibold after:block after:h-1 after:w-full after:bg-black after:rounded-full after:scale-x-100 after:origin-left after:transition-transform after:duration-300' : ''}`} onClick={() => {setActive('home'); handleclicked('home')}}>Home</a></li>

                        <li><a className={`plus-jakarta-sans-medium items-center cursor-pointer bookings ${active === 'bookings' ? 'text-black font-semibold after:block after:h-1 after:w-full after:bg-black after:rounded-full after:scale-x-100 after:origin-left after:transition-transform after:duration-300' : ''}`} onClick={() => {setActive('bookings'); handleclicked('bookings')}}>My-Bookings</a></li>

                        <li><a className={`plus-jakarta-sans-medium items-center cursor-pointer ${active === 'blog' ? 'text-black font-semibold after:block after:h-1 after:w-full after:bg-black after:rounded-full after:scale-x-100 after:origin-left after:transition-transform after:duration-300' : ''}`} onClick={() => {setActive('blog'); handleclicked('blog')}}>Blogs</a></li>

                        <li><a className={`plus-jakarta-sans-medium items-center cursor-pointer ${active === 'contact' ? 'text-black font-semibold after:block after:h-1 after:w-full after:bg-black after:rounded-full after:scale-x-100 after:origin-left after:transition-transform after:duration-300' : ''}`} onClick={() => {setActive('contact'); handleclicked('contact')}}>Contact Us</a></li>
                    </ul>
                </div>
                <div className="navbar-end mr-10 flex items-center ">
                    <a className="btn rounded-[99px] px-5 py-3.5 bg-[#176AE5] plus-jakarta-sans-bold text-[#FFFFFF] sm:px-5 sm:py-3.5 sm:text-base">Emergency</a>
                </div>
            </div>
        </div>
    );
};

export default Navbar;