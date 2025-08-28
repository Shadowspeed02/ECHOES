import React, { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import BlogCard from './BlogCard';
import BlogCardList from './BlogCardList';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { useNavigate } from 'react-router-dom';
import { setBlog } from '@/redux/blogSlice';
import axios from 'axios';

const RecentBlog = () => {
    const { blog } = useSelector(store => store.blog)
    const [selectedCategory, setSelectedCategory] = useState("")
    const navigate = useNavigate()
    const dispatch = useDispatch()
    
    // Extract unique categories from blogs
    const categories = blog ? [...new Set(blog.map(b => b.category))].filter(Boolean) : [];

    useEffect(() => {
        const getAllPublsihedBlogs = async () => {
            try {
                const res = await axios.get(`${import.meta.env.VITE_API_URL}/api/v1/blog/get-published-blogs`, { withCredentials: true })
                if (res.data.success) {
                    dispatch(setBlog(res.data.blogs))
                }
            } catch (error) {
                console.log(error);

            }
        }
        getAllPublsihedBlogs()
    }, [])

    return (
        <div className='bg-gray-100 dark:bg-gray-800 pb-10'>
            <div className='max-w-6xl mx-auto  flex flex-col space-y-4 items-center'>
                <h1 className='text-4xl font-bold pt-10 '>Recent Blogs</h1>
                <hr className=' w-24 text-center border-2 border-red-500 rounded-full' />
            </div>
            <div className='max-w-7xl mx-auto px-4'>
                <div className='grid md:grid-cols-12 gap-6'>
                    {/* Popular Categories Section - Center */}
                    <div className='md:col-span-12 mt-8'>
                        <div className='bg-white dark:bg-gray-700 p-5 rounded-md'>
                            <h1 className='text-2xl font-semibold text-center mb-4'>Popular Categories</h1>
                            <div className='flex flex-wrap justify-center gap-3 mb-6'>
                                {categories.map((category) => (
                                    <Badge 
                                        onClick={() => {
                                            setSelectedCategory(category);
                                            navigate(`/search?q=${encodeURIComponent(category)}`);
                                        }} 
                                        key={category} 
                                        className="cursor-pointer hover:bg-primary/80 text-base py-2 px-4"
                                        variant={selectedCategory === category ? "default" : "secondary"}
                                    >
                                        {category}
                                    </Badge>
                                ))}
                            </div>
                        </div>
                    </div>

                    {/* Recent Blogs - Center */}
                    <div className='md:col-span-8 md:col-start-3'>
                        <h2 className='text-2xl font-semibold mb-4 text-center'>Recent Posts</h2>
                        <div className='space-y-6'>
                            {blog?.slice(0, 4)?.map((blog, index) => (
                                <BlogCardList key={index} blog={blog} />
                            ))}
                        </div>
                    </div>

                    {/* Newsletter Section - Below */}
                    <div className='md:col-span-8 md:col-start-3'>
                        <div className='bg-white dark:bg-gray-700 p-6 rounded-md mt-6'>
                            <h1 className='text-xl font-semibold text-center'>Subscribe to Newsletter</h1>
                            <p className='text-sm text-gray-600 dark:text-gray-400 text-center mt-2'>
                                Get the latest posts and updates delivered straight to your inbox.
                            </p>
                            <div className="flex flex-col sm:flex-row gap-2 max-w-md mx-auto mt-4">
                                <Input
                                    type="email"
                                    placeholder="Enter your email"
                                    className="flex h-10 w-full rounded-md border bg-gray-200 dark:bg-gray-800 px-3 py-2 text-sm"
                                />
                                <Button>Subscribe</Button>
                            </div>
                        </div>
                    </div>

                    {/* Suggested Blogs Section - Below */}
                    <div className='md:col-span-8 md:col-start-3'>
                        <div className='bg-white dark:bg-gray-700 p-6 rounded-md mt-6'>
                            <h2 className="text-xl font-semibold mb-4 text-center">Suggested Blogs</h2>
                            <ul className="space-y-3">
                                {blog?.slice(0, 3).map((b, idx) => (
                                    <li
                                        key={idx}
                                        className="text-sm dark:text-gray-100 hover:underline cursor-pointer text-center"
                                        onClick={() => navigate(`/blogs/${b._id}`)}
                                    >
                                        {b.title}
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default RecentBlog
