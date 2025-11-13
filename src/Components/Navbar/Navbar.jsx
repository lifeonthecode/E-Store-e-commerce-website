import React, { useState } from 'react';
import { CiSearch } from 'react-icons/ci';
import { FaBagShopping } from 'react-icons/fa6';
import { FiUser } from 'react-icons/fi';
import { HiMenuAlt2 } from 'react-icons/hi';
import { IoMdClose } from 'react-icons/io';
import { MdKeyboardArrowDown } from 'react-icons/md';
import { Link } from 'react-router';


const categories = [
    {
        category: 'jewelry & accessories',
    },
    {
        category: 'clothing & shoes',
    },
    {
        category: 'home & living',
    },
    {
        category: 'wedding & party',
    },
    {
        category: 'toys & Entertainment',
    },
    {
        category: 'art & collectibles',
    },
    {
        category: 'craft supplies & tools',
    },
]

const Navbar = () => {

    const [activeCategory, setActiveCategory] = useState(3); // 3 number index
    const [isOpen, setIsOpen] = useState(false) // by default false

    return (
        <div className="w-full h-[152px] flex items-center justify-center bg-[#fff9f3] sticky top-0 left-0 z-50">
            <div className="max-w-[1320px] w-full mx-auto px-4 xl:px-0">
                {/* HEADER TOP  */}
                <div className="header_top w-full flex items-center justify-between gap-8">
                    {/* LOGO WRAPPER  */}
                    <div className="logo_wrapper">
                        <Link className='text-4xl text-[#eb6d20] capitalize font-semibold' to={'/'}>E-Store</Link>
                    </div>

                    {/* HEADER MIDDLE WRAPPER  */}
                    <div className="header_middle_wrapper max-w-[760px] w-full bg-[#ffffff] h-12  items-center gap-4 px-6 rounded-[50px] hidden xl:flex">
                        {/* ALL CATEGORY WRAPPER */}
                        <div className="dropdown dropdown-bottom max-w-[154px] w-full">
                            <div tabIndex={0} role="button" className="max-w-[154px] w-full h-8 rounded-[50px] bg-[#f5f6f8] text-xs font-medium capitalize flex items-center gap-1.5 px-4 cursor-pointer">all categories <MdKeyboardArrowDown /></div>
                            <ul tabIndex="-1" className="dropdown-content menu bg-base-100 rounded-box z-1 w-52 p-2 shadow-sm">

                                {
                                    categories?.map((item, index) => (
                                        <li key={index}><a>{item?.category}</a></li>
                                    ))
                                }
                            </ul>
                        </div>


                        <form className='w-full h-full relative'>
                            <input type="text" className='w-full h-full text-[#9a9a9a] text-xs font-medium capitalize outline-0' placeholder='Search anything' />
                            <button type='submit' className='absolute top-1/2 right-0 transform -translate-y-1/2 cursor-pointer'><CiSearch size={'1.5rem'} color='#5f5f5f' /></button>
                        </form>
                    </div>


                    {/* CTA WRAPPER */}
                    <div className="header_cta flex items-center gap-6">
                        <Link to={'#'} className='px-8 py-4 bg-[#eb6d20] rounded-[50px] text-xs text-white font-medium capitalize hidden sm:block'>help</Link>
                        <Link to={'#'} className='text-sm text-[#3e3e3e] font-normal capitalize flex items-center gap-2'><FiUser size={'1.5rem'} /> <span className='hidden sm:block'>account</span></Link>
                        <Link to={'#'} className='text-sm text-[#3e3e3e] font-normal capitalize flex items-center gap-2 relative'>
                            <FaBagShopping size={'1.5rem'} />
                            <span className='absolute -top-6 left-3 w-6 h-6 rounded-full flex items-center justify-center text-white text-xs font-normal bg-[#ed6d20]'>16</span>
                            <span className='hidden sm:block'>shopping</span>
                        </Link>
                    </div>
                </div>


                {/* HEADER BOTTOM WRAPPER  */}
                <div className="header_bottom mt-6 flex items-center justify-between gap-8">
                    <button onClick={() => setIsOpen(!isOpen)} className='px-8 py-3 rounded-[100px] bg-white cursor-pointer block xl:hidden'><HiMenuAlt2 size={'1.5rem'} color='#3e3e3e' /></button>

                    <div className="hidden xl:flex items-center gap-12">
                        {
                            categories?.map((item, index) => (
                                <button onClick={() => setActiveCategory(index)} className={`text-sm font-medium capitalize cursor-pointer relative ${activeCategory == index ? 'text-[#eb8426] before:absolute before:-bottom-2 before:left-0 before:w-12 before:h-1 before:bg-[#eb8426]' : 'text-[#3e3e3e]'}`} key={item?.category}>{item?.category}</button>
                            ))
                        }
                    </div>

                    <div className="header_middle_wrapper max-w-[760px] w-full bg-[#ffffff] h-12  items-center gap-4 px-6 rounded-[50px] flex xl:hidden">
                        {/* ALL CATEGORY WRAPPER */}
                        <div className="dropdown dropdown-bottom max-w-[154px] w-full hidden sm:block">
                            <div tabIndex={0} role="button" className="max-w-[154px] w-full h-8 rounded-[50px] bg-[#f5f6f8] text-xs font-medium capitalize flex items-center gap-1.5 px-4 cursor-pointer">all categories <MdKeyboardArrowDown /></div>
                            <ul tabIndex="-1" className="dropdown-content menu bg-base-100 rounded-box z-1 w-52 p-2 shadow-sm">

                                {
                                    categories?.map(item => (
                                        <li key={item?.category}><a>{item?.category}</a></li>
                                    ))
                                }
                            </ul>
                        </div>


                        <form className='w-full h-full relative'>
                            <input type="text" className='w-full h-full text-[#9a9a9a] text-xs font-medium capitalize outline-0' placeholder='Search anything' />
                            <button type='submit' className='absolute top-1/2 right-0 transform -translate-y-1/2 cursor-pointer'><CiSearch size={'1.5rem'} color='#5f5f5f' /></button>
                        </form>
                    </div>
                </div>
            </div>


            {/* MOBILE NAVBAR  */}
            <div className={`fixed top-[152px] right-0  w-full h-screen bg-[#3e3e3e] px-8 z-50 py-12 transform transition-transform duration-300 ${isOpen ? 'translate-x-0' : 'translate-x-full'}`}>

                <div className="flex items-center justify-end w-full mb-10">
                    <button onClick={() => setIsOpen(!isOpen)} className='w-12 h-12 border-2 border-[#eb8426] flex items-center justify-center rounded-full'><IoMdClose size={'1.5rem'} color='#eb8426' /></button>
                </div>
                <div className="flex flex-col items-start gap-4">
                    {
                        categories?.map((item, index) => (
                            <button onClick={() => {
                                setActiveCategory(index);
                                setIsOpen(!isOpen)

                            }} className={`inline text-sm font-medium capitalize cursor-pointer relative ${activeCategory == index ? 'text-[#eb8426] before:absolute before:-bottom-2 before:left-0 before:w-12 before:h-1 before:bg-[#eb8426]' : 'text-white'}`} key={item?.category}>{item?.category}</button>
                        ))
                    }
                </div>
            </div>
        </div >
    );
};

export default Navbar;