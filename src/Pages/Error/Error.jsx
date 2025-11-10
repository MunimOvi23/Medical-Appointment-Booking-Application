import React from 'react';
import error from './../../assets/error.png'
import { useNavigate } from 'react-router';

const Error = () => {
    
    const navigate = useNavigate();
    const handleClicked = () => {
        navigate("/");
    }
    return (
        <div className='bg-[#0F0F0F15] h-[500px]'>
            <div className='max-w-5xl mx-auto flex flex-col justify-center items-center mb-10'>
                <img className='h-[350px] w-[600px]' src={error} alt="error" />
                <h2 className='plus-jakarta-sans-extrabold2 text-[#0F0F0F]'>Opps! Page Not Found</h2>
                <button onClick={() => { handleClicked()}} className='btn rounded-xl px-5 py-3.5 bg-[#176AE5] plus-jakarta-sans-bold text-[#FFFFFF] mt-4'> BACK TO HOME</button>
            </div>
        </div>
        
    );
};

export default Error;