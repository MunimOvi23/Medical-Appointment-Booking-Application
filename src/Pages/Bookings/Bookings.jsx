import React, { useEffect, useState } from 'react';
import { useLocation, useNavigate, useOutletContext } from 'react-router';
import { ToastContainer, toast } from 'react-toastify';
import { BarChart, Bar, Cell, XAxis, YAxis, CartesianGrid } from 'recharts';
import { getElement, removeElement } from '../../Utility/StoredElement';

const colors = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042', 'red', 'pink'];

const getPath = (x, y, width, height) => {
  return `M${x},${y + height}C${x + width / 3},${y + height} ${x + width / 2},${y + height / 3}
  ${x + width / 2}, ${y}
  C${x + width / 2},${y + height / 3} ${x + (2 * width) / 3},${y + height} ${x + width}, ${y + height}
  Z`;
};

const TriangleBar = (props) => {
  const { fill, x, y, width, height } = props;

  return <path d={getPath(x, y, width, height)} stroke="none" fill={fill} />;
};

const Bookings = ({data}) => {

    const [bookingData, setBookingData] = useState(() => {
        const stored = getElement();
        return Array.isArray(stored) ? stored : [];
    });

    const [allDoctors, setAllDoctors] = useState([]);
    const navigate = useNavigate();
    const {setActive} = useOutletContext();
    const location = useLocation();

    useEffect(() => {
        if (data) {
            Promise.resolve(data).then(resolvedData => {
                setAllDoctors(Array.isArray(resolvedData) ? resolvedData : []);
            });
        }

        const storedBooking = getElement();
        setBookingData(Array.isArray(storedBooking) ? storedBooking : []);

        if (location.state?.showToast && location.state?.doctorName) {
            toast.success(`Appointment scheduled for ${location.state.doctorName} successfully`);

            navigate(location.pathname, { replace: true });
        }

        setActive('bookings');
        localStorage.setItem('activeTab', 'bookings');
    }, [data, location.state, navigate, setActive]);

    
    const handleClicked = () => {
        // console.log("hello");
        navigate("/");
    }

    const handleRemove = (id) =>{
        const strId = String(id);
        removeElement(strId);
        setBookingData(prev => prev.filter(item => item !== strId))
        setActive('bookings');
    }

    const BookingData = getElement();
    const Ddata = allDoctors.filter(item => bookingData.includes(String(item.id)));

    useEffect(() => {
            document.title = "Phudu | Bookings";
    }, []);
    
    return (
        <div className='bg-[#0F0F0F15] pt-2'>
            <ToastContainer />
            {bookingData.length > 0 ? (
                <>
                <div className='max-w-5xl mx-auto bg-[#ffffff] rounded-2xl px-2 py-4 pt-8'>
                    <BarChart
                    width={1000}
                    height={300}
                    data={Ddata}
                    margin={{
                        top: 20,
                        right: 30,
                        left: 20,
                        bottom: 5,
                    }}
                    >
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis className='plus-jakarta-sans-medium' dataKey="name" />
                    <YAxis />
                    <Bar className='plus-jakarta-sans-medium' dataKey="consultation_fees" fill="#8884d8" shape={<TriangleBar />} label={{ position: 'top' }}>
                        {Ddata.map((entry, index) => (
                        <Cell className='plus-jakarta-sans-medium' key={`cell-${index}`} fill={colors[index % 20]} />
                        ))}
                    </Bar>
                    </BarChart>
                </div>
            
                <div className='max-w-5xl mx-auto mt-20 pb-15'>
                    <h2 className='plus-jakarta-sans-extrabold2 text-[#0F0F0F] text-center'>My Today Appointments</h2>
                    <p className='plus-jakarta-sans-regular text-[#0F0F0F] opacity-80 text-center pt-4'>Our platform connects you with verified, experienced doctors across various specialties — all at your convenience.</p>

                    {allDoctors.filter(item => bookingData.includes(String(item.id))).map(datas => <div className='bg-[#FFFFFF] rounded-2xl px-8 py-8 mt-8' key={datas.id}>
                        <div className='flex justify-between'>
                            <h2 className='plus-jakarta-sans-bold text-[#0F0F0F]'>{datas.name}</h2>
                            <h2 className='plus-jakarta-sans-medium text-[#0F0F0F60]'>Appointment Fee : {datas.consultation_fees}  Taka + Vat</h2>
                        </div>
                        <h2 className='plus-jakarta-sans-medium text-[#0F0F0F60]'>{datas.degree}</h2>
                        <hr className='border-t-2 border-dotted text-[#0F0F0F20] mt-3'/>
                        <button onClick={()=> handleRemove(datas.id)} className='btn px-5 py-3 rounded-[99px] border-2 border-[#FF6666] plus-jakarta-sans-semibold text-[#FF0000] w-full mt-4 bg-[#ffffff]'>Cancel Appointment</button>
                    </div>)}
                </div>
                </>
            ) :(
                <div className='h-[275px] flex flex-col items-center pt-4'>
                    <h2 className='plus-jakarta-sans-extrabold2 text-[#0F0F0F]'>You Have not Booked any appointment yet</h2>
                    <p className='plus-jakarta-sans-regular text-[#0F0F0F] opacity-80 mt-3'>Our platform connects you with verified, experienced doctors across various specialities - all at your convenience.</p>
                    <button onClick={() => {setActive('home'); handleClicked()}} className='btn rounded-xl px-5 py-3.5 bg-[#176AE5] plus-jakarta-sans-bold text-[#FFFFFF] mt-4'>Book an Appointment</button>
                </div>
            )}
        </div>
    )
}

export default Bookings;