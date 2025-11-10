import React from 'react';
import sucessDoctor from './../../assets/success-doctor.png'
import successPatients from './../../assets/success-patients.png'
import sucessReview from './../../assets/success-review.png'
import sucessStaffs from './../../assets/success-staffs.png'
import CountUp from 'react-countup';
import { useInView } from 'react-intersection-observer';

const SuccessSection = () => {
    const [ref, inView] = useInView({
        triggerOnce: true, 
        threshold: 0.3, 
    });

    return (
        <div className='flex flex-col justify-center items-center bg-[#0F0F0F15] pb-20'>
            <h2 className='plus-jakarta-sans-extrabold2 text-[#0F0F0F]'>We Provide Best Medical Services</h2>
            <p className='plus-jakarta-sans-regular opacity-80 pt-3'>Our platform connects you with verified, experienced doctors across various specialties — all at your convenience. </p>

            <div className='flex gap-3 mt-8'>
                <div className=' bg-[#ffffff] px-5 py-3.5 rounded-2xl shadow-sm w-[159px]' ref={ref}>
                    <img className='h-[40px] w-[40px]' src={sucessDoctor} alt="DoctorCount" />
                    <h2 className='plus-jakarta-sans-extrabold2'>{inView ? (<CountUp start={0} end={199} duration={2.75} delay={0.3} />) : (0)}+</h2>
                    <p className='plus-jakarta-sans-semibold text-[#0F0F0F60]'>Total Doctors</p>
                </div>

                <div className=' bg-[#ffffff] px-5 py-3.5 rounded-2xl shadow-sm w-[159px]' ref={ref}>
                    <img className='h-[40px] w-[40px]' src={successPatients} alt="PatientsCount" />
                    <h2 className='plus-jakarta-sans-extrabold2'>{inView ? (<CountUp start={0} end={467} duration={2.75} delay={0.3} />) : (0)}+</h2>
                    <p className='plus-jakarta-sans-semibold text-[#0F0F0F60]'>Total Reviews</p>
                </div>

                <div className=' bg-[#ffffff] px-5 py-3.5 rounded-2xl shadow-sm w-[159px]' ref={ref}>
                    <img className='h-[40px] w-[40px]' src={sucessReview} alt="Review" />
                    <h2 className='plus-jakarta-sans-extrabold2'>{inView ? (<CountUp start={0} end={1900} duration={2.75} delay={0.3} />) : (0)}+</h2>
                    <p className='plus-jakarta-sans-semibold text-[#0F0F0F60]'>Patients</p>
                </div>

                <div className=' bg-[#ffffff] px-5 py-3.5 rounded-2xl shadow-sm w-[159px]' ref={ref}>
                    <img className='h-[40px] w-[40px]' src={sucessStaffs} alt="staffCount" />
                    <h2 className='plus-jakarta-sans-extrabold2'>{inView ? (<CountUp start={0} end={300} duration={2.75} delay={0.3} />) : (0)}+</h2>
                    <p className='plus-jakarta-sans-semibold text-[#0F0F0F60]'>Total Stuffs</p>
                </div>

            </div>
        </div>
    );
};

export default SuccessSection;