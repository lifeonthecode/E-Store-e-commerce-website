import React from 'react';
import { FaRegHeart } from 'react-icons/fa6';

const RecommendCards = ({ product }) => {
    return (
        <div className={`max-h-[418px] h-full w-full flex flex-col items-center justify-center rounded-md p-6 relative`} style={{
            background: product.bg
        }}>
            <div className='max-w-[200px] max-h-[200px] w-full h-full'>
                <img className='w-full h-full object-cover' src={product?.image} alt={product?.title} />
            </div>
            <div className='flex flex-col gap-6'>
                <div className="flex flex-col gap-4">
                    <p className='text-xs text-[#3e3e3e] font-medium capitalize'>colors</p>
                    <div className="flex items-center gap-1">
                        {
                            product?.colors?.map((item, index) => (
                                <span className={`w-4 h-4 rounded-full block`} style={{ background: item }} key={index}></span>
                            ))
                        }
                    </div>
                </div>

                <h4 className='text-sm text-[#3e3e3e] font-medium capitalize'>{product?.title}</h4>
                <p className='text-sm text-[#3e3e3e] font-medium'>{product?.price}$</p>
            </div>

            <div className="absolute top-6 right-6">
                <button className='w-8 h-8 rounded-full bg-white flex items-center justify-center cursor-pointer hover:bg-[#eb6020]'><FaRegHeart color='#3e3e3e' size={'1rem'} /></button>
            </div>
        </div>
    );
};

export default RecommendCards;