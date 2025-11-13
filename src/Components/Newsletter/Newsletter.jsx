import React from 'react';
import { GoArrowRight } from 'react-icons/go';

const Newsletter = () => {
    return (
        <div className="w-full flex items-center justify-center mb-12">
            <div className="max-w-[1320px] w-full mx-auto px-4 xl:px-0">
                <div className="w-full min-h-[370px] h-full bg-[#5959d9] rounded-md md:px-28 px-6 py-10">
                    <div className="flex flex-col gap-8">
                        <div className='flex flex-col gap-3 max-w-[551px] w-full'>
                            <p className='text-lg text-white font-medium capitalize'>yes!</p>
                            <p className='text-lg text-white font-medium'>Send me exclusive offers, unique gift ideas. and personalized tips for shopping and selling on commerce.</p>
                        </div>

                        <div className="flex flex-col gap-5 items-center justify-center w-full">
                            <form className='max-w-[648px] w-full h-[46px] bg-white rounded-[50px] relative'>
                                <input className='text-xs text-[#9a9a9a] font-normal capitalize w-full h-full  bg-transparent outline-0 pl-4' type="text" placeholder='Drop your Email...' />
                                <button className='sm:absolute sm:top-1/2 sm:right-4 transform sm:-translate-y-1/2 w-full sm:w-32 h-full sm:h-8 px-6 py-2 text-xs text-white flex items-center justify-center md:justify-normal gap-1 bg-[#eb8426] rounded-[50px] cursor-pointer capitalize' type="submit">subscribe <GoArrowRight /></button>
                            </form>
                            <p className='text-xs text-[#d6d6d6] font-medium underline sm:block hidden'>First oder only, you're ready?</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Newsletter;