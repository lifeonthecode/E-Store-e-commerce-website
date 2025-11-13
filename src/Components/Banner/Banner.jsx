import { images } from '../../constants/image'
import RecommendCards from '../Cards/RecommendCards';

const collections = [
    {
        title: 'clothing & shoes',
        image: images.banner_collection_1,
    },
    {
        title: 'home & living',
        image: images.banner_collection_2,
    },
    {
        title: 'art & collectibles',
        image: images.banner_collection_3,
    },
];


const products = [
    {
        title: 'vonna neva wainut sandalye chair',
        image: images.banner_product_1,
        colors: ['#7cb93e', '#33abc6', '#1ccd8d', '#3f65ea', '#f64a69', '#a635ec', '#f9a85d'],
        price: 195.13,
        bg: '#d3fbd9',
    },
    {
        title: 'wood lamp, floor lamp, lambader, decorative',
        image: images.banner_product_2,
        colors: ['#7cb93e', '#33abc6', '#1ccd8d', '#3f65ea', '#f64a69', '#a635ec', '#f9a85d'],
        price: 458.43,
        bg: '#ffe4bd',
    },
    {
        title: 'nockeby 3-seat saofa cover slipcover hand made with multiple',
        image: images.banner_product_3,
        colors: ['#7cb93e', '#33abc6', '#1ccd8d', '#3f65ea', '#f64a69', '#a635ec', '#f9a85d'],
        price: 789.67,
        bg: '#d9abfd',
    },
    {
        title: 'lace punch needle pillow covers with invisible zipper 16*16 inches',
        image: images.banner_product_4,
        colors: ['#7cb93e', '#33abc6', '#1ccd8d', '#3f65ea', '#f64a69', '#a635ec', '#f9a85d'],
        price: 43.23,
        bg: '#fdf0ab',
    },
]

const Banner = () => {
    return (
        <div className="w-full flex items-center justify-center pt-6 mb-12">
            <div className="max-w-[1320px] w-full mx-auto px-4 xl:px-0">

                {/* BANNER TOP  */}
                <div className="grid md:grid-cols-3 gap-6 pb-6">
                    {
                        collections?.map((item, index) => (
                            <div key={index} className='relative max-h-[180px] h-full'>
                                <img className='w-full h-full object-cover rounded-md' src={item?.image} alt={item?.title} />
                                <div className="absolute bottom-4 left-4">
                                    <h4 className='text-base text-white font-medium capitalize'>{item?.title}</h4>
                                </div>
                            </div>
                        ))
                    }
                </div>


                {/* BANNER BOTTOM  */}
                <div className="grid lg:grid-cols-4 md:grid-cols-2 sm:grid-cols-2  gap-6">
                    {
                        products?.map((item, index) => (
                            <RecommendCards product={item} key={index} />
                        ))
                    }
                </div>
            </div>
        </div>
    );
};

export default Banner;