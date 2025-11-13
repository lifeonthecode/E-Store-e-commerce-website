import Banner from "../../Components/Banner/Banner";
import Category from "../../Components/Category/Category";
import Products from "../../Components/Products/Products";
import RecommendProduct from "../../Components/RecommendProduct/RecommendProduct";
import SecondaryProducts from "../../Components/SecondaryProducts/SecondaryProducts";
import Support from "../../Components/Support/Support";
import Newsletter from './../../Components/Newsletter/Newsletter';


const Home = () => {
    return (
        <div>


            {/* BANNER COMPONENT  */}
            <Banner/>

            {/* SUPPORT COMPONENT  */}
            <Support/>

            {/* CATEGORY COMPONENT  */}
            <Category/>

            {/* PRODUCTS COMPONENT  */}
            <Products/>

            {/* RECOMMEND PRODUCT COMPONENT  */}
            <RecommendProduct/>

            {/* SECONDARY PRODUCTS COMPONENT  */}
            <SecondaryProducts/>


            {/* NEWSLETTER COMPONENT  */}
            <Newsletter/>

        </div>
    );
};

export default Home;