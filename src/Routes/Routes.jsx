import { createBrowserRouter } from "react-router";
import Root from "../Components/Root/Root";
import Home from "../Pages/Home/Home";
import { Suspense } from "react";
import DoctorDetails from "../Pages/DoctorDetails/DoctorDetails";
import Bookings from "../Pages/Bookings/Bookings";
import Blog from "../Pages/Blog/Blog";
import Error from "../Pages/Error/Error";


const data = fetch('DoctorData.json').then(res => res.json());
const BlogsData = fetch("Blogs.json").then(res => res.json());

export const router = createBrowserRouter([
  {
    path: "/",
    element: <Root />,
    children: [
        {index: true, 
         element: <Suspense fallback={<div className="flex justify-center items-center h-screen w-full"><span className="loading loading-bars loading-sm"></span></div>}>
          <Home data={data}></Home>
         </Suspense>
        },
        {
          path: '/doctordetails/:id',
          loader: async()=>{
            const res = await fetch('DoctorData.json')
            if(!res.ok){
              throw new Response("Failed to load doctor data", { status: res.status })
            }
            return res.json();
          },
          Component: DoctorDetails,
          errorElement: <Error></Error>
        },
        {
          path: '/bookings',
          element: <Suspense fallback={<div className="flex justify-center items-center h-screen w-full"><span className="loading loading-bars loading-sm"></span></div>}>
          <Bookings data={data}></Bookings>
         </Suspense>
        },
        {
          path: "/blog",
          element: <Suspense fallback={<div className="flex justify-center items-center h-screen w-full"><span className="loading loading-bars loading-sm"></span></div>}>
          <Blog BlogsData={BlogsData}></Blog>
          
         </Suspense>
        },
        {
          path: "*",
          Component: Error
        }
    ]
  },
]);


