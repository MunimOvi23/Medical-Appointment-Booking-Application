import React from 'react';
import R from './../../assets/rated.png'
import { NavLink } from 'react-router';

const DoctorCard = ({ doc }) => {
    
    return (
        
            <div className="card w-[320px] h-[500px] bg-base-100 shadow-lg rounded-2xl overflow-hidden px-4 py-4 mb-8">
            
            
                <figure className="w-full h-64 rounded-2xl bg-gray-100">
                    <img
                    src={doc.image}
                    alt={doc.name}
                    className="w-full h-full object-fit rounded-2xl"
                    />
                </figure>
            

            
                <div className="card-body">
                    <div className='flex gap-8'>
                        <h2 className='plus-jakarta-sans-medium2 px-2.5 py-1 bg-[#09982F20] w-[89px] rounded-[99px] text-[#09982F] flex justify-center -ml-6 items-center'>Available</h2>

                        <h2 className='plus-jakarta-sans-medium2 px-2.5 py-1 bg-[#176AE520] w-[162px] rounded-[99px] text-[#176AE5] flex justify-center -ml-6 items-center'>{doc.experience} Experience</h2>
                    </div>
                    <h2 className="card-title -ml-6 plus-jakarta-sans-extrabold3 mt-1">{doc.name}</h2>
                    <p className='plus-jakarta-sans-medium text-[#0F0F0F60] -ml-6  flex items-center h-[50px]'>{doc.degree}</p>
                    <hr class="border-t-2 border-dotted text-[#0F0F0F20] -ml-6 -mr-6"></hr>
                    <div className='flex gap-1 items-center'>
                        <img className='w-4 h-4 -ml-6 text-[#0F0F0F70]' src={R} alt="rated-img" />
                        <h2 className='text-[#0F0F0F70] plus-jakarta-sans-medium'>{doc.registration_number}</h2>
                    </div>
                    <div className='mt-4'>
                        <NavLink to={`/doctordetails/${doc.id}`}>
                            <button className='w-[287px] bg-[#FFFFFF] border border-[#176AE5] px-5 py-1.5 rounded-[99px] plus-jakarta-sans-bold text-[#176AE5] -ml-6'>View Details</button>
                        </NavLink>
                    </div>
                </div>
            </div>
        
    );
};

export default DoctorCard;
