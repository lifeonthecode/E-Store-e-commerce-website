
const SectionHeader = ({title, description}) => {
    return (
        <div className='flex flex-col gap-2 mb-12'>
            <h3 className='text-lg text-[#3e3e3e] font-medium capitalize'>{title}</h3>
            {
                description && <p className='text-sm text-[#9a9a9a] font-medium'>{description}</p>
            }
        </div>
    );
};

export default SectionHeader;