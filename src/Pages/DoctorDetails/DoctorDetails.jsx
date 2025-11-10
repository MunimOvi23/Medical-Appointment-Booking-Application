import React, { useEffect } from 'react';
import { useLoaderData, useNavigate, useOutletContext, useParams } from 'react-router';
import Rated from "./../../assets/rated.png";
import frame from './../../assets/Frame.png'
import { getElement, setElement } from '../../Utility/StoredElement';
import { ToastContainer, toast } from 'react-toastify';


const DoctorDetails = () => {
    const navigate = useNavigate();
    const {setActive} = useOutletContext();
    const {booking, setBooking} = useOutletContext();
    const data = useLoaderData();
    // console.log(data);
    const {id} = useParams();
    const dataId = parseInt(id);
    // console.log(typeof dataId);
    const details = data.find(d => d.id === dataId);
    // console.log(details);

    useEffect(() => {
        if (details?.name) {
            document.title = `Phudu | ${details.name}`;
        } else {
            document.title = "Phudu | Doctor Details";
        }
    }, [details]);

    const handleClicked = (id, name) =>{
        // console.log("Clicked", id);

        const storedItem = getElement();
        const alreadyBooked = storedItem.includes(id);


        if(alreadyBooked){
            toast.error(`Appointment already scheduled for today`);
            setActive('home')
        }else{
            setElement(id);
            const updatedBooking = [...booking, id];
            setBooking(updatedBooking);
            toast.success(`Appointment scheduled for ${name} successfully`);
            setActive('bookings')
            navigate("/bookings", { state: { showToast: true, doctorName: details.name } });
        }  
    }

    return (
        <div className='bg-[#0F0F0F15] pt-3 pb-15'>
            <div className='max-w-5xl mx-auto flex flex-col justify-center items-center bg-[#FFFFFF] rounded-3xl px-20 py-10'>
                <h2 className='plus-jakarta-sans-extrabold'>Doctor’s Profile Details</h2>
                <h2 className='plus-jakarta-sans-medium text-[#14141470] mt-4 text-center'>Lorem ipsum dolor sit amet consectetur. Sit enim blandit orci tortor amet ut. Suscipit sed est fermentum magna. Quis vitae tempus facilisis turpis imperdiet mattis donec dignissim volutpat.</h2>
            </div>
            
            <div className='pt-6'>
                <div className='max-w-5xl mx-auto flex px-6 py-6 bg-[#ffffff] gap-6 rounded-3xl'>
                    <div>
                        <img className='w-[383px] h-[335px] object-fit rounded-[15px]' src={details.image} alt="Doctor-image" />
                    </div>

                    <div className='w-full flex flex-col justify-center items-stretch'>
                        <h2 className='plus-jakarta-sans-extrabold'>{details.name}</h2>
                        <p className='plus-jakarta-sans-medium text-[#0F0F0F60] pt-3'>{details.degree}</p>
                        <p className='plus-jakarta-sans-medium text-[#0F0F0F60]'>{details.speciality}</p>
                        <p className='plus-jakarta-sans-medium text-[#0F0F0F50]'>Working at</p>
                        <h2 className='plus-jakarta-sans-bold'>{details.working_at}</h2>
                        <hr className='border-t-2 border-dotted text-[#0F0F0F20] mt-3'/>
                        <div className='flex items-center gap-2 pt-2'>
                            <img className='h-[20px] w-[20px]' src={Rated} alt="Rated-img" />
                            <h6 className='plus-jakarta-sans-medium text-[#0F0F0F70]'>{details.registration_number}</h6>
                        </div>
                        <hr className='border-t-2 border-dotted text-[#0F0F0F20] mt-3'/>
                        <div className='flex pt-3'>
                            <span className='plus-jakarta-sans-bold'>Availability</span> 
                            <div className='flex gap-3 pl-3'>
                                {
                                details.availability_days.map((days,index) => <h2 key={index} className='px-2.5 bg-[#FFA0001A] border-[#FFA00033] rounded-[99px] gap-4'><span className='plus-jakarta-sans-medium2 text-[#FFA000]'>{days}</span></h2>)
                                }
                            </div>
                        </div>
                        <div className='flex pt-4'>
                            <span className='manrope-Extra-Bold'>Consultation Fee: </span><span className='manrope-Extra-Bold text-[#176AE5]'>&nbsp;&nbsp;&nbsp;Taka : {details.consultation_fees}</span><span className='manrope-Medium text-[#14141450]'>(incl. Vat)</span><span className='manrope-Medium text-[#176AE5]'> Per consultation</span>
                        </div>
                    </div>
                </div>
            </div>

            <div className='max-w-5xl mx-auto bg-[#FFFFFF] rounded-3xl px-8 py-8 mt-6'>
                <h2 className='plus-jakarta-sans-extrabold3 text-center text-[#141414] mb-2'>Book an Appointment</h2>
                <hr className='border-t-2 border-dotted text-[#0F0F0F20] mt-3'/>
                <div className='flex justify-between pt-2'>
                    <h2 className='plus-jakarta-sans-bold'>Availability</h2>
                    <h2 className='bg-[#09982F10] rounded-[99px] px-2.5 plus-jakarta-sans-medium2 text-[#09982F]'>Doctor Available Today</h2>
                </div>
                <hr className='border-t-2 text-[#0F0F0F10] mt-2'/>
                <div className='flex items-center gap-2 px-4 py-1 bg-[#FFA00010] rounded-[99px] w-[950px] mt-4'>
                    <img className='h-[16px] w-[16px]' src={frame} alt="frame-img" />
                    <h2 className='manrope-Medium2 text-[#FFA000]'>Due to high patient volume, we are currently accepting appointments for today only. We appreciate your understanding and cooperation.</h2>
                </div>

                <button onClick={() => {handleClicked(id,details.name)}} className='bg-[#176AE5] rounded-[99px] px-5 py-2 w-full plus-jakarta-sans-bold text-[#FFFFFF] mt-10'>Book Appointment Now</button>
                <ToastContainer />
            </div>
        </div>
    );
};

export default DoctorDetails;