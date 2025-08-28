import React from 'react'
import { Link } from 'react-router-dom'
import Logo from '../assets/logo.png'
import { FaFacebook, FaInstagram, FaPinterest, FaTwitterSquare } from 'react-icons/fa'

const Footer = () => {
  return (
    <footer className='bg-gray-800 text-gray-200 py-10'>
      <div className='max-w-7xl mx-auto px-4 md:flex md:justify-between'>
        {/*  info */}
        <div className='mb-6 md:mb-0 max-w-sm'>
            <Link to='/' className='flex gap-3 items-center group'>
              <img 
                src={Logo} 
                alt="Blog Logo" 
                className='invert w-12 h-12 transform group-hover:scale-105 transition-transform duration-200'
              />
              <h1 className='text-3xl font-bold group-hover:text-red-500 transition-colors duration-200'>
                Blog
              </h1>
            </Link>
            <p className='mt-4 text-gray-300'>
              Sharing insights, tutorials, and ideas on web development and tech.
            </p>
            <div className='mt-4 space-y-2 text-gray-400'>
                <p className='flex items-center'>
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                    123 Blog St, Style City, NY 10001
                </p>
                <a href="mailto:support@blog.com" className='flex items-center hover:text-red-500 transition-colors duration-200'>
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                    </svg>
                    support@blog.com
                </a>
                <a href="tel:(123)456-7890" className='flex items-center hover:text-red-500 transition-colors duration-200'>
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                    </svg>
                    (123) 456-7890
                </a>
            </div>
        </div>
        {/* customer service link */}
        <div className='mb-6 md:mb-0'>
            <h3 className='text-xl font-semibold'>Quick Links</h3>
            <ul className='mt-2 text-sm space-y-2'>
                <li>
                    <Link 
                        to="/" 
                        className="hover:text-red-500 transition-colors duration-200"
                    >
                        Home
                    </Link>
                </li>
                <li>
                    <Link 
                        to="/blogs" 
                        className="hover:text-red-500 transition-colors duration-200"
                    >
                        Blogs
                    </Link>
                </li>
                <li>
                    <Link 
                        to="/about" 
                        className="hover:text-red-500 transition-colors duration-200"
                    >
                        About Us
                    </Link>
                </li>
                <li>
                    <Link 
                        to="/faq" 
                        className="hover:text-red-500 transition-colors duration-200"
                    >
                        FAQs
                    </Link>
                </li>
            </ul>
        </div>
        {/* social media links */}
        <div className='mb-6 md:mb-0'>
            <h3 className='text-xl font-semibold'>Follow Us</h3>
            <div className='flex space-x-4 mt-2'>
                <a 
                    href="https://facebook.com" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="text-2xl hover:text-red-500 transition-colors duration-200"
                >
                    <FaFacebook/>
                </a>
                <a 
                    href="https://instagram.com" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="text-2xl hover:text-red-500 transition-colors duration-200"
                >
                    <FaInstagram/>
                </a>
                <a 
                    href="https://twitter.com" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="text-2xl hover:text-red-500 transition-colors duration-200"
                >
                    <FaTwitterSquare/>
                </a>
                <a 
                    href="https://pinterest.com" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="text-2xl hover:text-red-500 transition-colors duration-200"
                >
                    <FaPinterest/>
                </a>
            </div>
        </div>
        {/* newsletter subscription */}
        <div>
            <h3 className='text-xl font-semibold'>Stay in the Loop</h3>
            <p className='mt-2 text-sm'>Subscribe to get special offers, free giveaways, and more</p>
            <form 
                onSubmit={(e) => {
                    e.preventDefault();
                    // Add your newsletter subscription logic here
                    e.target.reset();
                }} 
                className='mt-4 flex'
            >
                <input 
                    type="email" 
                    required
                    placeholder='Your email address'
                    className='w-full p-2 rounded-l-md bg-gray-700 text-gray-200 
                             focus:outline-none focus:ring-2 focus:ring-red-500 
                             border border-gray-600 focus:border-red-500 
                             transition-colors duration-200'
                />
                <button 
                    type='submit' 
                    className='bg-red-600 text-white px-6 rounded-r-md 
                             hover:bg-red-700 transition-colors duration-200 
                             focus:outline-none focus:ring-2 focus:ring-red-500 
                             focus:ring-offset-2 focus:ring-offset-gray-800'
                >
                    Subscribe
                </button>
            </form>
        </div>
      </div>
      {/* bottom section */}
      <div className='mt-8 border-t border-gray-700 pt-6 text-center text-sm'>
        <p>&copy; {new Date().getFullYear()} <span className='text-red-500'>Blog</span>. All rights reserved</p>
      </div>
    </footer>
  )
}

export default Footer