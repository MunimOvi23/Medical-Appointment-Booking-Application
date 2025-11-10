import React, { useEffect } from 'react';
import Banner from '../Banner/Banner';
import Doctors from '../Doctors/Doctors';
import SuccessSection from '../SuccessSection/SuccessSection';
import { use } from 'react';


const Home = ({data}) => {

    const datas = use(data);
    // const datas = useLoaderData()
    // console.log(datas)

    useEffect(() => {
        document.title = "Phudu | Home";
    }, []);

    return (
        <div>
            <Banner></Banner>
            <Doctors datas={datas}></Doctors>
            <SuccessSection></SuccessSection>
        </div>
    );
};

export default Home;