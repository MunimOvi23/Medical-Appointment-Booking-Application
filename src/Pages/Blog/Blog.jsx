import React, { use, useEffect } from 'react';
import { useOutletContext } from 'react-router';

const Blog = ({BlogsData}) => {
    const dataBlog = use(BlogsData);
    // console.log(dataBlog);
    const { setActive } = useOutletContext();

    useEffect(() => {
        setActive('blog');
        localStorage.setItem('activeTab', 'blog');
    }, [setActive]);
    
    useEffect(() => {
        document.title = "Phudu | Blog";
    }, []);

    return (
        <div className='bg-[#0F0F0F15]'>
            <div className='max-w-5xl mx-auto pb-20'>
                <h2 className='plus-jakarta-sans-extrabold text-center pt-4'>Blogs</h2>
                <p className='plus-jakarta-sans-medium text-[#14141470] mt-4 text-center pb-8'>Let's explore some basic concept that will make you a good developer</p>
                {dataBlog.map((blog,index) => <div className='max-w-5xl mx-auto flex flex-col mt-4 px-6 py-6 bg-[#ffffff] gap-3 rounded-3xl' key={index}>
                    <h2 className='plus-jakarta-sans-extrabold4'>{blog.question}</h2>
                    <hr className='border-t-2 border-dotted text-[#0F0F0F20]'/>
                    <h2 className='manrope-Medium text-[#176AE5]'>Answer :</h2>
                    <h2 className='text-[#0F0F0F80] plus-jakarta-sans-medium'>{blog.answer}</h2>
                    <hr className='border-t-2 border-dotted text-[#0F0F0F20]'/>
                    <h2 className='text-[#0F0F0F80] plus-jakarta-sans-medium'>Added at 2025-10-16</h2>
                </div>)}
            </div>
        </div>
    );
};

export default Blog;