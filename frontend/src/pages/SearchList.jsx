import BlogCard from '@/components/BlogCard';
import React, { useEffect } from 'react'
import { useSelector } from 'react-redux';
import { useLocation } from 'react-router-dom';

const SearchList = () => {
    const location = useLocation();
    const params = new URLSearchParams(location.search);
    const query = params.get('q');
    const { blog } = useSelector(store => store.blog)

    const filteredBlogs = blog ? blog.filter(
        (blog) =>
            blog.title?.toLowerCase().includes(query?.toLowerCase()) ||
            blog.subtitle?.toLowerCase().includes(query?.toLowerCase()) ||
            blog.category?.toLowerCase() === query?.toLowerCase()
    ) : [];
   
    useEffect(()=>{
        window.scrollTo(0,0)
    },[])
    return (
        <div className='pt-32'>
            <div className='max-w-6xl mx-auto'>
                <h2 className='text-2xl font-semibold mb-5'>Search Results for: "{query}"</h2>
                {filteredBlogs.length === 0 ? (
                    <div className="text-center py-10">
                        <p className="text-gray-500 dark:text-gray-400">No blogs found matching your search criteria</p>
                    </div>
                ) : (
                    <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7 my-10'>
                        {filteredBlogs.map((blog) => (
                            <BlogCard key={blog._id} blog={blog} />
                        ))}
                    </div>
                )}

            </div>
        </div>
    )
}

export default SearchList
