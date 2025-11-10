import React, { useState } from 'react';
import DoctorCard from '../DoctorCard/DoctorCard';

const Doctors = ({datas}) => {
    const alldoc = datas;
    
    // console.log(alldoc);
    const [visible, setVisible] = useState(6);
    return (
        <div className='bg-[#0F0F0F15] pb-1'>
            <div className='max-w-6xl mx-auto'>
                <div className='flex flex-col items-center'>
                    <h2 className='plus-jakarta-sans-extrabold2'>Our Best Doctors</h2>
                    <p className='plus-jakarta-sans-regular opacity-80 text-center mt-4 mb-8'>Our platform connects you with verified, experienced doctors across various specialties — all at your convenience. Whether it's a<br /> routine checkup or urgent consultation, book appointments in minutes and receive quality care you can trust.</p>
                </div>

                <div className="flex flex-col items-center mb-12">
                    
                    <div className="inline-grid grid-cols-3 gap-x-[20px]">
                        {alldoc.slice(0, visible).map(doc => (
                        <DoctorCard key={doc.registration_number} doc={doc} />))}
                    </div>

                    
                    {visible < alldoc.length && (<button className="bg-[#176AE5] px-7.5 py-2 rounded-[99px] plus-jakarta-sans-bold text-[#FFFFFF]" onClick={() => setVisible(alldoc.length)}>View All Doctors</button>)}
                </div>
            </div>
        </div>
    );
};

export default Doctors;