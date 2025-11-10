import React from 'react';
import logo from '../../assets/logo.png'
import { FaFacebook } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";
import { FaLinkedin } from "react-icons/fa";
import { FaYoutubeSquare } from "react-icons/fa";
import { useNavigate } from 'react-router';

const Footer = ({active, setActive}) => {

    const navigate = useNavigate();

    const handleclicked = (name) =>{
        if(name === 'home'){
            navigate("/");
        }else if(name === 'bookings'){
            navigate("/bookings")
        }else if(name === 'blog'){
            navigate('/blog')
        }
    }
    return (
        
        <footer className="footer footer-horizontal footer-center  text-base-content rounded p-10 bg-[#FFFFFF]">
            <div className='flex items-center justify-center gap-2 pt-10'>
                <img src={logo} alt="Logo" className="h-8 w-8 cursor-pointer"/>
                <h2 className="plus-jakarta-sans-extrabold text-[#0F0F0F] cursor-pointer">Phudu</h2>
            </div>
                <div className="navbar-center hidden lg:flex mt-2"> 
                    <ul className="flex items-center gap-5 text-[#0F0F0F95]">
                        <li><a className={`plus-jakarta-sans-medium items-center cursor-pointer ${active === 'home' ? 'text-black font-semibold after:block after:h-1 after:w-full after:bg-black after:rounded-full after:scale-x-100 after:origin-left after:transition-transform after:duration-300' : ''}`} onClick={() => {setActive('home');handleclicked('home')}}>Home</a></li>

                        <li><a className={`plus-jakarta-sans-medium items-center cursor-pointer ${active === 'bookings' ? 'text-black font-semibold after:block after:h-1 after:w-full after:bg-black after:rounded-full after:scale-x-100 after:origin-left after:transition-transform after:duration-300' : ''}`} onClick={() => {setActive('bookings');handleclicked('bookings')}}>My-Bookings</a></li>

                        <li><a className={`plus-jakarta-sans-medium items-center cursor-pointer ${active === 'blog' ? 'text-black font-semibold after:block after:h-1 after:w-full after:bg-black after:rounded-full after:scale-x-100 after:origin-left after:transition-transform after:duration-300' : ''}`} onClick={() => {setActive('blog');handleclicked('blog')}}>Blogs</a></li>

                        <li><a className={`plus-jakarta-sans-medium items-center cursor-pointer ${active === 'contact' ? 'text-black font-semibold after:block after:h-1 after:w-full after:bg-black after:rounded-full after:scale-x-100 after:origin-left after:transition-transform after:duration-300' : ''}`} onClick={() => {setActive('contact');handleclicked('contact')}}>Contact Us</a></li>
                    </ul>
                </div>

                <hr className="border-t border-gray-300 w-[691px]" />
                
                <div className='flex gap-6 mb-8'>
                    <a href="https://www.facebook.com" target="_blank">
                        <FaFacebook style={{ color: "#1877f2" }} size={28}/>
                    </a>
                    <a href="https://www.twitter.com" target="_blank">
                        <FaXTwitter style={{ color: "#000000" }} size={28}/>
                    </a>
                    <a href="https://www.linkedin.com/in/munim-bin-muquith/" target="_blank">
                        <FaLinkedin style={{ color: "#0a66c2" }} size={28}/>
                    </a>
                    <a href="https://www.youtube.com" target="_blank">
                        <FaYoutubeSquare style={{ color: "#ff0000" }} size={28}/>
                    </a>
                </div>
            
        </footer>
    );
};

export default Footer;