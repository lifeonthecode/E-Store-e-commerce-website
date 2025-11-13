import { images } from '../../constants/image'

const supports = [
    {
        title: 'a community doing good',
        description: 'Commerce is a global online marketplace, where people.',
        image: images.support_1,
    },
    {
        title: 'Support independent creators',
        description: 'Just millions of people selling the things the love.',
        image: images.support_2,
    },
    {
        title: 'Peace of mind',
        description: 'Privacy is the highest priority of our dedicated team.',
        image: images.support_3,
    },
]

const Support = () => {
    return (
        <div className="w-full flex items-center justify-center mb-12">
            <div className="max-w-[1320px] w-full mx-auto px-4 xl:px-0">

                <div className="grid lg:grid-cols-3 md:grid-cols-2 gap-6">
                    {
                        supports?.map((item, index) => (
                            <div key={index} className='w-full max-h-[174px] h-full bg-[#f5f6f8] rounded-md flex items-center justify-between gap-6 p-6'>
                                {/* TEXT CONTENT  */}
                                <div className="flex flex-col gap-3">
                                    <h4 className='text-base text-[#0b0b0b] font-medium capitalize'>{item?.title}</h4>
                                    <p className='text-xs text-[#292929] font-normal'>{item?.description}</p>
                                </div>

                                {/* IMAGE WRAPPER  */}
                                <div className='max-w-[126px] max-h-[126px] w-full h-full'>
                                    <img className='w-full h-full object-cover rounded-full' src={item?.image} alt={item?.title} />
                                </div>
                            </div>
                        ))
                    }
                </div>

            </div>
        </div>
    );
};

export default Support;