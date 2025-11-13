// Import Swiper styles
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import { Swiper, SwiperSlide } from 'swiper/react';
// import Swiper core and required modules
import { Autoplay } from 'swiper/modules';

import { images } from '../../constants/image'
import ProductCard from '../Cards/ProductCard';



const products = [
    {
        title: 'distressed tote lather bag leather bag',
        image: images.product_1,
        price: 216.27,
    },
    {
        title: 'womens cognac leather elastic straps',
        image: images.product_2,
        price: 195.13,
    },
    {
        title: 'distressed tote lather bag leather bag',
        image: images.product_3,
        price: 910.76,
    },
    {
        title: 'high top canvas shoes',
        image: images.product_4,
        price: 341.02,
    },
    {
        title: 'rose gold moissanite vintage wedding set',
        image: images.product_5,
        price: 3344.13,
    },
    {
        title: 'blue topaz bangle 24k gold plated handmade',
        image: images.product_6,
        price: 789.09,
    },
    {
        title: 'distressed tote lather bag leather bag',
        image: images.product_1,
        price: 216.27,
    },
    {
        title: 'womens cognac leather elastic straps',
        image: images.product_2,
        price: 195.13,
    },
    {
        title: 'distressed tote lather bag leather bag',
        image: images.product_3,
        price: 910.76,
    },
]


const breakpoint = {
    640: {
        slidesPerView: 2,
        spaceBetween: 24,
    },
    768: {
        slidesPerView: 4,
        spaceBetween: 24,
    },
    1024: {
        slidesPerView: 6,
        spaceBetween: 24,
    },
}


const SecondaryProducts = () => {
    return (
        <div className="w-full flex items-center justify-center mb-12">
            <div className="max-w-[1320px] w-full mx-auto px-4 xl:px-0">

                {/* SWIPER SLIDER  */}
                <div className="slider_container">
                    <Swiper // install Swiper modules
                        modules={[Autoplay]}
                        autoplay={{
                            delay: 2500,
                            disableOnInteraction: false
                        }}

                        loop={true}
                        breakpoints={breakpoint}
                    >


                        {
                            products?.map((item, index) => (
                                <SwiperSlide key={index}>
                                    <ProductCard product={item}></ProductCard>
                                </SwiperSlide>
                            ))
                        }
                    </Swiper>
                </div>

            </div>
        </div>

    );
};

export default SecondaryProducts;