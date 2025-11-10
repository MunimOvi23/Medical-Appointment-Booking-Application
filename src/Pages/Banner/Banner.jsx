import React from 'react';
import banner from './../../assets/banner-img-1.png'

const Banner = () => {
    return (
        <div className='h-[766px] bg-[#0F0F0F15] pt-3'>
            <div className="max-w-6xl mx-auto bg-gradient-to-b from-[#0F0F0F15] to-[#FFFFFF] h-[700px] flex items-center justify-center rounded-3xl shadow-[0_0_3px_rgba(255,255,255,1)]">
                <div className='w-full px-4 md:w-3/4 text-center'>
                    <h2 className="plus-jakarta-sans-extrabold2 mt-14  md:text-5xl">Dependable Care, Backed by Trusted<br /> Professionals.</h2>
                    <p className="plus-jakarta-sans-medium2 mt-5 md:text-xl w-[832px] h-[52px] opacity-80">
                        Our platform connects you with verified, experienced doctors across various specialties — all at your convenience. Whether <br />it's a routine checkup or urgent consultation, book appointments in minutes and receive quality care you can trust.
                    </p>

                    <div className="join justify-center mt-6 flex flex-col md:flex-row gap-3 items-center">
                        <div>
                            <label className="input join-item flex items-center rounded-2xl w-[450px]">
                                
                                <input type="email" placeholder="Search any doctor..." required className="w-full md:w-auto plus-jakarta-sans-regular" />
                            </label>
                        </div>
                        <button className="btn join-item rounded-[99px] w-[150px] px-3.5 py-2 bg-[#176AE5] plus-jakarta-sans-bold text-[#ffffff]">Search Now</button>
                    </div>

                    <div className='flex justify-center items-center gap-6 mt-10 '>
                        <img className='h-[280px] w-[378px] object-cover rounded-2xl' src={banner} alt="banner-img" />
                        <img className='h-[280px] w-[378px] object-cover rounded-2xl' src={banner} alt="banner-img" />
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Banner;
