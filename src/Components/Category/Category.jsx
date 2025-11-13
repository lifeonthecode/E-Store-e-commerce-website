// Import Swiper styles
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import { Swiper, SwiperSlide } from 'swiper/react';
// import Swiper core and required modules
import { Navigation, Pagination } from 'swiper/modules';

import { images } from '../../constants/image'
import SectionHeader from '../SectionHeader/SectionHeader';





const categories = [
    {
        title: 'craft kits',
        image: images.category_1,
    },
    {
        title: 'throw pillows',
        image: images.category_2,
    },
    {
        title: 'natural glass',
        image: images.category_3,
    },
    {
        title: 'self-care',
        image: images.category_4,
    },
    {
        title: 'gift ideas',
        image: images.category_5,
    },
    {
        title: 'wall decor',
        image: images.category_6,
    },
    {
        title: 'wedding',
        image: images.category_7,
    },
    {
        title: 'life style',
        image: images.category_8,
    },
    {
        title: 'craft kits',
        image: images.category_1,
    },
];

const breakpoint = {
    640: {
        slidesPerView: 4,
        spaceBetween: 24,
    },
    768: {
        slidesPerView: 6,
        spaceBetween: 24,
    },
    1024: {
        slidesPerView: 8,
        spaceBetween: 24,
    },
}

const Category = () => {
    return (
        <div className="w-full flex items-center justify-center mb-12">
            <div className="max-w-[1320px] w-full mx-auto px-4 xl:px-0">

                {/* SECTION HEADER  */}
                <SectionHeader title={"find things you'll love. Support independent sellers."} description={'Only on polka'} />

                {/* SWIPER SLIDER  */}
                <div className="slider_container">
                    <Swiper // install Swiper modules
                        modules={[Navigation, Pagination]}
                        navigation
                        pagination={{ clickable: true }}
                        breakpoints={breakpoint}
                    >


                        {
                            categories?.map((item, index) => (
                                <SwiperSlide key={index}>
                                    <div className="w-full flex flex-col gap-6 items-center justify-center">
                                        <div className='max-w-36 w-full max-h-36 h-full rounded-md p-2 bg-white shadow-lg'>
                                            <img className='w-32 h-32 rounded-md object-cover' src={item?.image} alt={item?.title} />
                                        </div>
                                        <h4 className='text-sm text-[#3e3e3e] font-medium capitalize'>{item?.title}</h4>
                                    </div>
                                </SwiperSlide>
                            ))
                        }
                    </Swiper>
                </div>

            </div>
        </div>
    );
};

export default Category;