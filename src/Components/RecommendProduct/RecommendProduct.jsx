import React, { useState } from 'react';
import { images } from '../../constants/image';
import RecommendCards from '../Cards/RecommendCards';
const categories = [
    {
        title: 'modern farmhouse',
        category: 'farmhouse'
    },
    {
        title: 'eclectic decor',
        category: 'eclectic'
    },
    {
        title: 'polka boha decor',
        category: 'polka'
    },
    {
        title: 'minimalist style',
        category: 'minimalist'
    },
    {
        title: 'anniversary gift',
        category: 'anniversary'
    },
    {
        title: 'wedding gifts',
        category: 'wedding'
    },
];


const products = [
    // farmhouse
    {
        title: 'rovena riva series 6 psc. wide seating claret red chair',
        image: images.recommend_2,
        price: 195.13,
        colors: ['#7cb93e', '#33abc6', '#1ccd8d', '#3f65ea', '#f64a69', '#a635ec', '#f9a85d'],
        bg: '#fff7d3',
        category: 'farmhouse'
    },
    {
        title: 'iphone 12 128GB (RED) apple',
        image: images.recommend_3,
        price: 458.43,
        colors: ['#7cb93e', '#33abc6', '#1ccd8d', '#3f65ea', '#f64a69', '#a635ec', '#f9a85d'],
        bg: '#ffbdbd',
        category: 'farmhouse'
    },
    {
        title: 'rovena riva series 6 psc. wide seating claret red chair',
        image: images.recommend_4,
        price: 789.43,
        colors: ['#7cb93e', '#33abc6', '#1ccd8d', '#3f65ea', '#f64a69', '#a635ec', '#f9a85d'],
        bg: '#c0abfd',
        category: 'farmhouse'
    },
    {
        title: 'rovena riva series 6 psc. wide seating claret red chair',
        image: images.recommend_2,
        price: 195.13,
        colors: ['#7cb93e', '#33abc6', '#1ccd8d', '#3f65ea', '#f64a69', '#a635ec', '#f9a85d'],
        bg: '#fff7d3',
        category: 'farmhouse'
    },
    {
        title: 'iphone 12 128GB (RED) apple',
        image: images.recommend_3,
        price: 458.43,
        colors: ['#7cb93e', '#33abc6', '#1ccd8d', '#3f65ea', '#f64a69', '#a635ec', '#f9a85d'],
        bg: '#ffbdbd',
        category: 'farmhouse'
    },


    // eclectic     
    {
        title: 'rovena riva series 6 psc. wide seating claret red chair',
        image: images.recommend_2,
        price: 195.13,
        colors: ['#7cb93e', '#33abc6', '#1ccd8d', '#3f65ea', '#f64a69', '#a635ec', '#f9a85d'],
        bg: '#fff7d3',
        category: 'eclectic'
    },
    {
        title: 'iphone 12 128GB (RED) apple',
        image: images.recommend_3,
        price: 458.43,
        colors: ['#7cb93e', '#33abc6', '#1ccd8d', '#3f65ea', '#f64a69', '#a635ec', '#f9a85d'],
        bg: '#ffbdbd',
        category: 'eclectic'
    },
    {
        title: 'rovena riva series 6 psc. wide seating claret red chair',
        image: images.recommend_4,
        price: 789.43,
        colors: ['#7cb93e', '#33abc6', '#1ccd8d', '#3f65ea', '#f64a69', '#a635ec', '#f9a85d'],
        bg: '#c0abfd',
        category: 'eclectic'
    },
    {
        title: 'rovena riva series 6 psc. wide seating claret red chair',
        image: images.recommend_2,
        price: 195.13,
        colors: ['#7cb93e', '#33abc6', '#1ccd8d', '#3f65ea', '#f64a69', '#a635ec', '#f9a85d'],
        bg: '#fff7d3',
        category: 'eclectic'
    },
    {
        title: 'iphone 12 128GB (RED) apple',
        image: images.recommend_3,
        price: 458.43,
        colors: ['#7cb93e', '#33abc6', '#1ccd8d', '#3f65ea', '#f64a69', '#a635ec', '#f9a85d'],
        bg: '#ffbdbd',
        category: 'eclectic'
    },


    // polka 
    {
        title: 'rovena riva series 6 psc. wide seating claret red chair',
        image: images.recommend_2,
        price: 195.13,
        colors: ['#7cb93e', '#33abc6', '#1ccd8d', '#3f65ea', '#f64a69', '#a635ec', '#f9a85d'],
        bg: '#fff7d3',
        category: 'polka'
    },
    {
        title: 'iphone 12 128GB (RED) apple',
        image: images.recommend_3,
        price: 458.43,
        colors: ['#7cb93e', '#33abc6', '#1ccd8d', '#3f65ea', '#f64a69', '#a635ec', '#f9a85d'],
        bg: '#ffbdbd',
        category: 'polka'
    },
    {
        title: 'rovena riva series 6 psc. wide seating claret red chair',
        image: images.recommend_4,
        price: 789.43,
        colors: ['#7cb93e', '#33abc6', '#1ccd8d', '#3f65ea', '#f64a69', '#a635ec', '#f9a85d'],
        bg: '#c0abfd',
        category: 'polka'
    },
    {
        title: 'rovena riva series 6 psc. wide seating claret red chair',
        image: images.recommend_2,
        price: 195.13,
        colors: ['#7cb93e', '#33abc6', '#1ccd8d', '#3f65ea', '#f64a69', '#a635ec', '#f9a85d'],
        bg: '#fff7d3',
        category: 'polka'
    },

    // minimalist 
    {
        title: 'rovena riva series 6 psc. wide seating claret red chair',
        image: images.recommend_2,
        price: 195.13,
        colors: ['#7cb93e', '#33abc6', '#1ccd8d', '#3f65ea', '#f64a69', '#a635ec', '#f9a85d'],
        bg: '#fff7d3',
        category: 'minimalist'
    },
    {
        title: 'iphone 12 128GB (RED) apple',
        image: images.recommend_3,
        price: 458.43,
        colors: ['#7cb93e', '#33abc6', '#1ccd8d', '#3f65ea', '#f64a69', '#a635ec', '#f9a85d'],
        bg: '#ffbdbd',
        category: 'minimalist'
    },
    {
        title: 'rovena riva series 6 psc. wide seating claret red chair',
        image: images.recommend_4,
        price: 789.43,
        colors: ['#7cb93e', '#33abc6', '#1ccd8d', '#3f65ea', '#f64a69', '#a635ec', '#f9a85d'],
        bg: '#c0abfd',
        category: 'minimalist'
    },

    // anniversary 
    {
        title: 'rovena riva series 6 psc. wide seating claret red chair',
        image: images.recommend_2,
        price: 195.13,
        colors: ['#7cb93e', '#33abc6', '#1ccd8d', '#3f65ea', '#f64a69', '#a635ec', '#f9a85d'],
        bg: '#fff7d3',
        category: 'anniversary'
    },
    {
        title: 'iphone 12 128GB (RED) apple',
        image: images.recommend_3,
        price: 458.43,
        colors: ['#7cb93e', '#33abc6', '#1ccd8d', '#3f65ea', '#f64a69', '#a635ec', '#f9a85d'],
        bg: '#ffbdbd',
        category: 'anniversary'
    },
    {
        title: 'rovena riva series 6 psc. wide seating claret red chair',
        image: images.recommend_4,
        price: 789.43,
        colors: ['#7cb93e', '#33abc6', '#1ccd8d', '#3f65ea', '#f64a69', '#a635ec', '#f9a85d'],
        bg: '#c0abfd',
        category: 'anniversary'
    },
    {
        title: 'rovena riva series 6 psc. wide seating claret red chair',
        image: images.recommend_2,
        price: 195.13,
        colors: ['#7cb93e', '#33abc6', '#1ccd8d', '#3f65ea', '#f64a69', '#a635ec', '#f9a85d'],
        bg: '#fff7d3',
        category: 'anniversary'
    },

    // wedding 
    {
        title: 'rovena riva series 6 psc. wide seating claret red chair',
        image: images.recommend_2,
        price: 195.13,
        colors: ['#7cb93e', '#33abc6', '#1ccd8d', '#3f65ea', '#f64a69', '#a635ec', '#f9a85d'],
        bg: '#fff7d3',
        category: 'wedding'
    },
    {
        title: 'iphone 12 128GB (RED) apple',
        image: images.recommend_3,
        price: 458.43,
        colors: ['#7cb93e', '#33abc6', '#1ccd8d', '#3f65ea', '#f64a69', '#a635ec', '#f9a85d'],
        bg: '#ffbdbd',
        category: 'wedding'
    },
    {
        title: 'rovena riva series 6 psc. wide seating claret red chair',
        image: images.recommend_4,
        price: 789.43,
        colors: ['#7cb93e', '#33abc6', '#1ccd8d', '#3f65ea', '#f64a69', '#a635ec', '#f9a85d'],
        bg: '#c0abfd',
        category: 'wedding'
    },
    {
        title: 'rovena riva series 6 psc. wide seating claret red chair',
        image: images.recommend_2,
        price: 195.13,
        colors: ['#7cb93e', '#33abc6', '#1ccd8d', '#3f65ea', '#f64a69', '#a635ec', '#f9a85d'],
        bg: '#fff7d3',
        category: 'wedding'
    },
    {
        title: 'iphone 12 128GB (RED) apple',
        image: images.recommend_3,
        price: 458.43,
        colors: ['#7cb93e', '#33abc6', '#1ccd8d', '#3f65ea', '#f64a69', '#a635ec', '#f9a85d'],
        bg: '#ffbdbd',
        category: 'wedding'
    },

]

const RecommendProduct = () => {
    const [activeCategory, setActiveCategory] = useState('minimalist');

    const filterProducts = products.filter(item => item.category === activeCategory);

    return (
        <div className="w-full flex items-center justify-center mb-12">
            <div className="max-w-[1320px] w-full mx-auto px-4 xl:px-0">

                <div className="grid lg:grid-cols-6 md:grid-cols-3 grid-cols-2 gap-6 mb-14">
                    {
                        categories?.map((item, index) => (
                            <button onClick={() => setActiveCategory(item?.category)} key={index} className={`text-base font-medium capitalize py-3 cursor-pointer relative ${activeCategory == item?.category ? 'text-[#eb8426] before:absolute before:bottom-0 before:left-0 before:w-full before:h-[2px] before:bg-[#eb8426]' : 'text-[#3e3e3e]'}`}>{item?.title}</button>
                        ))
                    }
                </div>

                {/* PRODUCTS CONTAINER   */}
                <div className="grid lg:grid-cols-4 md:grid-cols-2 gap-6">

                    {/* FIRST WRAPPER STATIC  */}
                    <div className="w-full max-h-[418px] h-full ">
                        <img className='w-full h-full object-cover rounded-md' src={images?.recommend_1} alt="recommended product" />
                    </div>

                    {
                        filterProducts?.map((item, index) => (
                            <RecommendCards product={item} key={index} />
                        ))
                    }
                </div>
            </div>
        </div>
    );
};

export default RecommendProduct;