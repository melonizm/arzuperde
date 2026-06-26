import FooterThree from "../common/elements/footer/FooterThree";
import HeadTitle from "../common/elements/head/HeadTitle";
import HeroSlider from "../common/components/curtain/HeroSlider";
import CategoryQuickLinks from "../common/components/curtain/CategoryQuickLinks";
import ProductTabs from "../common/components/curtain/ProductTabs";
import AboutSection from "../common/components/curtain/AboutSection";
import ContactCTA from "../common/components/curtain/ContactCTA";
import TrustSection from "../common/components/curtain/TrustSection";
import HeaderOne from "../common/elements/header/HeaderOne";

const Home = () => {
    return (
        <>
            <HeadTitle 
                pageTitle="Ana Sayfa | Arzu Perde" 
                pageDescription="Tül perde, fon perde, stor, zebra ve jaluzi modelleri. En uygun fiyatlar, ücretsiz ölçüm ve profesyonel montaj hizmetiyle Arzu Perde'de."
            />
            <HeaderOne />
            <main id="main-content">
                <HeroSlider />
                <CategoryQuickLinks />
                <ProductTabs />
                <TrustSection />
                <AboutSection />
                <ContactCTA />
            </main>
            <FooterThree />
        </>
    );
}

export default Home;
