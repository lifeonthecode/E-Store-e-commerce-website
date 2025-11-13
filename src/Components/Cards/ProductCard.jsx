import React from 'react';
import { FaRegHeart } from 'react-icons/fa6';

const ProductCard = ({ product }) => {
    return (
        <div className='w-full h-[290px]  rounded-md shadow-md flex flex-col justify-between bg-white p-2 relative'>
            <div className='w-full flex items-center justify-center'>
                <img className='w-[184px] h-[184px] object-contain' src={product?.image} alt={product?.title} />
            </div>
            <div className='flex flex-col ga-4'>
                <h4 className='text-sm text-[#3e3e3e] font-medium capitalize'>{product?.title}</h4>
                <p className='text-sm text-[#3e3e3e] font-medium capitalize'>{product?.price}$</p>
            </div>
            <div className="absolute top-6 right-6">
                <button className='w-8 h-8 rounded-full bg-white flex items-center justify-center cursor-pointer hover:bg-[#eb6020] border-[#e9e9e9] border-2'><FaRegHeart color='#3e3e3e' size={'1rem'} /></button>
            </div>
        </div>
    );
};

export default ProductCard;