import { FaArrowTurnUp, FaFacebook, FaLinkedinIn, FaPinterest, FaTwitter } from 'react-icons/fa6';
import { Link } from 'react-router';

const Footer = () => {

    const scrollToTop = () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        })
    }

    return (
        <div className="w-full flex items-center justify-center py-10 bg-white">
            <div className="max-w-[1320px] w-full mx-auto px-4 xl:px-0">
                {/* FOOTER TOP WRAPPER  */}
                <div className="grid lg:grid-cols-6 md:grid-cols-3 sm:grid-cols-2 grid-cols-1 justify-between gap-6">

                    {/* FOOTER WRAPPER  */}
                    <div className='flex-col gap-5 col-span-2 md:flex hidden'>
                        {/* LOGO WRAPPER  */}
                        <div className="logo_wrapper">
                            <Link className='text-4xl text-[#eb6d20] capitalize font-semibold' to={'/'}>E-Store</Link>
                        </div>
                        <p className='text-sm text-[#3e3e3e] font-normal capitalize'>cricklewood, london NW2 6qg, UK</p>
                        <div className='grid grid-cols-4 max-w-44 w-full gap-4'>
                            <Link to={'#'} className='text-white w-8 h-8 rounded-full flex items-center justify-center bg-[#1877f2]'><FaFacebook /></Link>
                            <Link to={'#'} className='text-white w-8 h-8 rounded-full flex items-center justify-center bg-[#1da1f2]'><FaTwitter /></Link>
                            <Link to={'#'} className='text-white w-8 h-8 rounded-full flex items-center justify-center bg-[#2867b2]'><FaLinkedinIn /></Link>
                            <Link to={'#'} className='text-white w-8 h-8 rounded-full flex items-center justify-center bg-[#ea4c89]'><FaPinterest /></Link>
                        </div>
                    </div>

                    {/* FOOTER SHOP WRAPPER  */}
                    <div className="sm:flex flex-col gap-6 hidden">
                        <h4 className=''>shop</h4>
                        <ul className='flex flex-col gap-3'>
                            <li><Link className='text-sm text-[#292929] font-normal capitalize'>gift</Link></li>
                            <li><Link className='text-sm text-[#292929] font-normal capitalize'>site map</Link></li>
                            <li><Link className='text-sm text-[#292929] font-normal capitalize'>polka blog</Link></li>
                            <li><Link className='text-sm text-[#292929] font-normal capitalize'>login</Link></li>
                            <li><Link className='text-sm text-[#292929] font-normal capitalize'>sign in</Link></li>
                        </ul>
                    </div>



                    {/* FOOTER SELL WRAPPER  */}
                    <div className="sm:flex flex-col gap-6 hidden">
                        <h4 className='text-base text-[#3e3e3e] font-medium capitalize'>sell</h4>
                        <ul className='flex flex-col gap-3'>
                            <li><Link className='text-sm text-[#292929] font-normal capitalize'>sell on polka</Link></li>
                            <li><Link className='text-sm text-[#292929] font-normal capitalize'>teams</Link></li>
                            <li><Link className='text-sm text-[#292929] font-normal capitalize'>forums</Link></li>
                            <li><Link className='text-sm text-[#292929] font-normal capitalize'>affiliates</Link></li>
                        </ul>
                    </div>

                    {/* FOOTER ABOUT WRAPPER  */}
                    <div className="sm:flex flex-col gap-6 hidden">
                        <h4 className='text-base text-[#3e3e3e] font-medium capitalize'>about</h4>
                        <ul className='flex flex-col gap-3'>
                            <li><Link className='text-sm text-[#292929] font-normal capitalize'>polka, inc</Link></li>
                            <li><Link className='text-sm text-[#292929] font-normal capitalize'>policies</Link></li>
                            <li><Link className='text-sm text-[#292929] font-normal capitalize'>investors</Link></li>
                            <li><Link className='text-sm text-[#292929] font-normal capitalize'>careers</Link></li>
                            <li><Link className='text-sm text-[#292929] font-normal capitalize'>press</Link></li>
                        </ul>
                    </div>

                    {/* FOOTER WRAPPER  */}
                    <div className="sm:flex flex-col gap-6 hidden">
                        <h4 className='text-base text-[#3e3e3e] font-medium capitalize'>help</h4>
                        <ul className='flex flex-col gap-3'>
                            <li><Link className='text-sm text-[#292929] font-normal capitalize'>help center</Link></li>
                            <li><Link className='text-sm text-[#292929] font-normal capitalize'>trust and safety</Link></li>
                            <li><Link className='text-sm text-[#292929] font-normal capitalize'>privacy settings</Link></li>
                        </ul>
                    </div>



                    {/* MOBILE FOOTER WRAPPER  */}
                    <div className="block sm:hidden">

                        {/* SHOP WRAPPER  */}
                        <div className="collapse collapse-arrow bg-base-100 border border-base-300">
                            <input type="radio" name="my-accordion-2" defaultChecked />
                            <div className="collapse-title text-base text-[#3e3e3e] font-medium capitalize">shop</div>
                            {/* <div className="collapse-content text-sm">Click the "Sign Up" button in the top right corner and follow the registration process.</div> */}
                            <div className="collapse-content">
                                <ul className='flex flex-col gap-3'>
                                    <li><Link className='text-sm text-[#292929] font-normal capitalize'>gift</Link></li>
                                    <li><Link className='text-sm text-[#292929] font-normal capitalize'>site map</Link></li>
                                    <li><Link className='text-sm text-[#292929] font-normal capitalize'>polka blog</Link></li>
                                    <li><Link className='text-sm text-[#292929] font-normal capitalize'>login</Link></li>
                                    <li><Link className='text-sm text-[#292929] font-normal capitalize'>sign in</Link></li>
                                </ul>
                            </div>
                        </div>

                        {/* ABOUT WRAPPER  */}
                        <div className="collapse collapse-arrow bg-base-100 border border-base-300">
                            <input type="radio" name="my-accordion-2" />
                            <div className="collapse-title text-base text-[#3e3e3e] font-medium capitalize">about</div>
                            <div className="collapse-content">
                                <ul className='flex flex-col gap-3'>
                                    <li><Link className='text-sm text-[#292929] font-normal capitalize'>polka, inc</Link></li>
                                    <li><Link className='text-sm text-[#292929] font-normal capitalize'>policies</Link></li>
                                    <li><Link className='text-sm text-[#292929] font-normal capitalize'>investors</Link></li>
                                    <li><Link className='text-sm text-[#292929] font-normal capitalize'>careers</Link></li>
                                    <li><Link className='text-sm text-[#292929] font-normal capitalize'>press</Link></li>
                                </ul>
                            </div>
                        </div>

                        {/* SELL WRAPPER  */}
                        <div className="collapse collapse-arrow bg-base-100 border border-base-300">
                            <input type="radio" name="my-accordion-2" />
                            <div className="collapse-title text-base text-[#3e3e3e] font-medium capitalize">sell</div>
                            <div className="collapse-content text-sm">
                                <ul className='flex flex-col gap-3'>
                                    <li><Link className='text-sm text-[#292929] font-normal capitalize'>sell on polka</Link></li>
                                    <li><Link className='text-sm text-[#292929] font-normal capitalize'>teams</Link></li>
                                    <li><Link className='text-sm text-[#292929] font-normal capitalize'>forums</Link></li>
                                    <li><Link className='text-sm text-[#292929] font-normal capitalize'>affiliates</Link></li>
                                </ul>
                            </div>
                        </div>

                        {/* HELP WRAPPER  */}
                        <div className="collapse collapse-arrow bg-base-100 border border-base-300">
                            <input type="radio" name="my-accordion-2" />
                            <div className="collapse-title text-base text-[#3e3e3e] font-medium capitalize">help</div>
                            <div className="collapse-content">
                                <ul className='flex flex-col gap-3'>
                                    <li><Link className='text-sm text-[#292929] font-normal capitalize'>help center</Link></li>
                                    <li><Link className='text-sm text-[#292929] font-normal capitalize'>trust and safety</Link></li>
                                    <li><Link className='text-sm text-[#292929] font-normal capitalize'>privacy settings</Link></li>
                                </ul>
                            </div>
                        </div>
                    </div>

                </div>


                {/* FOOTER BOTTOM WRAPPER  */}
                <div className="flex justify-between gap-6 mt-10">
                    <p className='text-sm text-[#3e3e3e] font-normal capitalize'>&copy; 2025 commerce, inc</p>

                    <div className="items-center gap-12 md:flex hidden">
                        <Link className='text-sm text-[#3e3e3e] font-normal capitalize'>privacy policy</Link>
                        <Link className='text-sm text-[#eb8426] font-normal capitalize'>terms of use</Link>
                        <Link className='text-sm text-[#3e3e3e] font-normal capitalize'>cookies</Link>
                    </div>

                    <button onClick={scrollToTop} className='text-sm text-[#3e3e3e] font-medium capitalize flex items-center gap-3 px-6 py-2 bg-[#e9e9e9] rounded-md cursor-pointer hover:bg-[#eb8426] hover:text-white'>scroll to top <FaArrowTurnUp /></button>
                </div>
            </div>
        </div>
    );
};

export default Footer;