import React, { useState } from 'react';
import Navbar from '../Header/Navbar';
import Footer from '../Footer/Footer';
import { Outlet, useLocation } from 'react-router';

const Root = () => {
    const [active, setActive] = useState('home');
    const [booking, setBooking] = useState([]);
    const location = useLocation();

    const allValidPath = ['/','/bookings','/blog'];
    const knownPath = allValidPath.includes(location.pathname) || location.pathname.startsWith('/doctordetails/');

    const hideFooter = !knownPath;

    return (
        <div>
            <Navbar active={active} setActive={setActive}></Navbar>
            <Outlet context={{active, setActive , booking, setBooking}}></Outlet>
            {!hideFooter && <Footer active={active} setActive={setActive}></Footer>}
        </div>
    );
};

export default Root;