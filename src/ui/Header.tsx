import React from 'react'
import logo from '../assets/logo.webp';
import {IoClose, IoSearchOutline} from 'react-icons/io5';
import { FiShoppingBag, FiStar, FiUser } from 'react-icons/fi';
import Container from './Container';
import {  FaChevronDown } from 'react-icons/fa';
import { Link } from 'react-router-dom';

const bottomNavigation = [
  {title: 'Home', link: '/'},
  {title: 'Shop', link: '/product'},
  {title: 'Cart', link: '/cart'},
  {title: 'Orders', link: '/orders'},
  {title: 'My Account', link: '/profile'},
  {title: 'Blog', link: '/blog'},
]

const Header = () => {
  const [searchText, setSearchText] = React.useState('');
  return (
    <div className='w-full bg-white'>
    
      <div className="max-w-6xl mx-auto h-20 flex items-center justify-between px-4 lg:px-0">
       <Link to={"/"} className="flex items-center gap-2">
          <img src={logo} alt="logo" className="w-44"/>
       </Link>
        {/* Search bar */}
        <div className="hidden md:inline-flex max-w-3xl w-full relative">
          <input onChange={(e)=>setSearchText(e.target.value)} value={searchText} type="text" className='w-full flex-1 rounded-full text-gray-900 text-lg placeholder:text-base placeholder:tracking-wide shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 placeholder:font-normal focus:ring-1 focus:ring-darkText sm:text-sm px-4 py-2' placeholder='Search products...'/>
         {searchText ? (<IoClose onClick={() => setSearchText('')} className='absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 text-xl cursor-pointer'/>):(<IoSearchOutline className='absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 text-xl cursor-pointer'/>)}
          
        </div>
        {/*Menu items */}
        <div className="flex items-center gap-x-6 text-2xl">
          <Link to={"/profile"} className="relative block ">
          <FiUser className="hover:text-sky-400 duration-200 cursor-pointer"/> 
          </Link>
          <Link to={'/favorite'}  className="relative block ">
            <FiStar className='hover:text-sky-400 duration-200 cursor-pointer'/>
            <span className='absolute -top-2 -right-2 w-5 h-5 rounded-full bg-sky-400 text-white text-xs flex items-center justify-center'>0</span>
          </Link>
          <Link to={'/cart'}  className="relative block ">
            <FiShoppingBag className='hover:text-sky-400 duration-200 cursor-pointer'/>
            <span className='absolute -top-2 -right-2 w-5 h-5 rounded-full bg-sky-400 text-white text-xs flex items-center justify-center'>0</span>
          </Link>
        </div>

      </div>

      <div className="w-full bg-zinc-900 text-white">
        <Container className="py-2 max-w-4xl flex items-center justify-between ">
          <p className="flex items-center gap-1">Select Category <FaChevronDown/></p>
          {
            bottomNavigation.map((item) => (
              <Link key={item.link} to={item.link} className="uppercase  hidden md:inline-flex text-sm font-semibold text-white/80 hover:text-white duration-200 relative overflow-hidden group:">
                {item.title}
                <span className="inline-flex w-full h-[1px] bg-white absolute bottom-0 left-0 transform -translate-x-[105%] group-hover:translate-x-0 duration-200"></span>
              </Link>
            ))
          }
        </Container>


      </div>
    </div>
  )
}

export default Header;