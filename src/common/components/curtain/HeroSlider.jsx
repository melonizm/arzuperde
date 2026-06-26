import Slider from "react-slick";
import Link from "next/link";

const HeroSlider = () => {

    const slides = [
        {
            id: 1,
            image: "/images/perdeler/beyaz-keten-tul-perde.webp",
            title: "Arzu Perde'de Alışveriş Vakti",
            subtitle: "Premium kalite perdeler ile mekanlarınızı dönüştürün. En geniş perde koleksiyonu, uygun fiyat garantisiyle.",
            cta: "Şimdi Keşfedin",
            link: "/products",
        },
        {
            id: 2,
            image: "/images/perdeler/kadife-fon-perde-bordo.webp",
            title: "Yaz Sezonu Koleksiyonu",
            subtitle: "Tül, stor, zebra, fon ve daha fazlası. %40'a varan indirimlerle şimdi alışveriş yapın.",
            cta: "Ürünleri İncele",
            link: "/products",
        },
        {
            id: 3,
            image: "/images/perdeler/zebra-perde-krem.avif",
            title: "Ücretsiz Ölçüm & Montaj",
            subtitle: "Profesyonel ekibimiz ile ücretsiz ölçüm ve montaj hizmeti. Hemen randevu alın.",
            cta: "Randevu Al",
            link: "/contact",
        },
        {
            id: 4,
            image: "/images/perdeler/blackout-fon-perde-siyah.webp",
            title: "Blackout & Fon Perdeler",
            subtitle: "Karartma özellikli fon perdeler ile gece gündüz konfor. Isı ve ses yalıtımı.",
            cta: "Fon Perdeleri Gör",
            link: "/products?cat=fon-perde",
        }
    ];

    const arrowStyle = {
        position: 'absolute',
        top: '50%',
        transform: 'translateY(-50%)',
        zIndex: 10,
        width: '52px',
        height: '52px',
        borderRadius: '50%',
        backgroundColor: 'rgba(255, 255, 255, 0.15)',
        border: '2px solid rgba(255,255,255,0.3)',
        cursor: 'pointer',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        transition: 'all 0.3s ease',
        backdropFilter: 'blur(10px)',
    };

    function SlickNextArrow(props) {
        const { onClick } = props;
        return (
            <button
                style={{ ...arrowStyle, right: '30px' }}
                onClick={onClick}
                aria-label="Sonraki slayt"
                onMouseEnter={e => { e.currentTarget.style.backgroundColor = '#dc2626'; e.currentTarget.style.borderColor = '#dc2626'; }}
                onMouseLeave={e => { e.currentTarget.style.backgroundColor = 'rgba(255,255,255,0.15)'; e.currentTarget.style.borderColor = 'rgba(255,255,255,0.3)'; }}
            >
                <i className="fal fa-arrow-right" style={{ fontSize: '20px', color: '#fff' }}></i>
            </button>
        );
    }

    function SlickPrevArrow(props) {
        const { onClick } = props;
        return (
            <button
                style={{ ...arrowStyle, left: '30px' }}
                onClick={onClick}
                aria-label="Önceki slayt"
                onMouseEnter={e => { e.currentTarget.style.backgroundColor = '#dc2626'; e.currentTarget.style.borderColor = '#dc2626'; }}
                onMouseLeave={e => { e.currentTarget.style.backgroundColor = 'rgba(255,255,255,0.15)'; e.currentTarget.style.borderColor = 'rgba(255,255,255,0.3)'; }}
            >
                <i className="fal fa-arrow-left" style={{ fontSize: '20px', color: '#fff' }}></i>
            </button>
        );
    }

    const slideSettings = {
        dots: true,
        infinite: true,
        speed: 1000,
        fade: true,
        autoplay: true,
        autoplaySpeed: 5000,
        slidesToShow: 1,
        slidesToScroll: 1,
        nextArrow: <SlickNextArrow />,
        prevArrow: <SlickPrevArrow />,
        appendDots: dots => (
            <div style={{ bottom: '24px' }}>
                <ul style={{ margin: 0, padding: 0 }}>{dots}</ul>
            </div>
        ),
        customPaging: () => (
            <div style={{
                width: '32px', height: '4px', borderRadius: '2px',
                background: 'rgba(255,255,255,0.35)',
                transition: 'all 0.3s',
            }}></div>
        ),
    };

    return (
        <div style={{ position: 'relative', overflow: 'hidden' }}>
            <Slider {...slideSettings}>
                {slides.map((slide) => (
                    <div key={slide.id}>
                        <div style={{
                            position: 'relative',
                            width: '100%',
                            height: 'calc(100vh - 130px)',
                            minHeight: '450px',
                            maxHeight: '700px',
                            overflow: 'hidden',
                        }}>
                            <img
                                src={slide.image}
                                alt={slide.title}
                                width={1920}
                                height={700}
                                fetchpriority={slide.id === 1 ? 'high' : undefined}
                                loading={slide.id === 1 ? 'eager' : 'lazy'}
                                decoding={slide.id === 1 ? 'sync' : 'async'}
                                style={{
                                    width: '100%', height: '100%',
                                    objectFit: 'cover', objectPosition: 'center',
                                }}
                            />
                            <div style={{
                                position: 'absolute', inset: 0,
                                background: 'linear-gradient(135deg, rgba(10,10,20,0.8) 0%, rgba(220,38,38,0.35) 60%, rgba(10,10,20,0.6) 100%)',
                                display: 'flex', alignItems: 'center',
                            }}>
                                <div className="container">
                                    <div style={{ maxWidth: '600px', color: '#fff' }}>
                                        <span style={{
                                            display: 'inline-block',
                                            padding: '6px 18px',
                                            background: 'rgba(220,38,38,0.3)',
                                            border: '1px solid rgba(220,38,38,0.5)',
                                            borderRadius: '20px',
                                            fontSize: '12px',
                                            fontWeight: '600',
                                            letterSpacing: '1px',
                                            textTransform: 'uppercase',
                                            marginBottom: '16px',
                                        }}>Arzu Perde</span>
                                        <h1 style={{
                                            fontSize: '48px', fontWeight: '800',
                                            marginBottom: '16px', lineHeight: '1.15',
                                            textShadow: '0 2px 20px rgba(0,0,0,0.3)',
                                        }}>
                                            {slide.title}
                                        </h1>
                                        <p style={{
                                            fontSize: '17px', marginBottom: '32px',
                                            opacity: 0.85, lineHeight: '1.7',
                                        }}>
                                            {slide.subtitle}
                                        </p>
                                        <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
                                            <Link href={slide.link}>
                                                <a style={{
                                                    display: 'inline-flex', alignItems: 'center', gap: '8px',
                                                    padding: '14px 32px',
                                                    background: '#dc2626',
                                                    color: '#fff',
                                                    borderRadius: '30px',
                                                    fontSize: '15px', fontWeight: '700',
                                                    textDecoration: 'none',
                                                    transition: 'all 0.3s',
                                                    boxShadow: '0 4px 20px rgba(220,38,38,0.4)',
                                                }}
                                                    onMouseEnter={e => { e.currentTarget.style.background = '#ef4444'; e.currentTarget.style.transform = 'translateY(-2px)'; }}
                                                    onMouseLeave={e => { e.currentTarget.style.background = '#dc2626'; e.currentTarget.style.transform = 'none'; }}
                                                >
                                                    {slide.cta}
                                                    <i className="fas fa-arrow-right" style={{ fontSize: '13px' }}></i>
                                                </a>
                                            </Link>
                                            <Link href="/about">
                                                <a style={{
                                                    display: 'inline-flex', alignItems: 'center', gap: '8px',
                                                    padding: '14px 32px',
                                                    background: 'transparent',
                                                    color: '#fff',
                                                    border: '2px solid rgba(255,255,255,0.3)',
                                                    borderRadius: '30px',
                                                    fontSize: '15px', fontWeight: '600',
                                                    textDecoration: 'none',
                                                    transition: 'all 0.3s',
                                                }}
                                                    onMouseEnter={e => { e.currentTarget.style.borderColor = '#fff'; e.currentTarget.style.background = 'rgba(255,255,255,0.1)'; }}
                                                    onMouseLeave={e => { e.currentTarget.style.borderColor = 'rgba(255,255,255,0.3)'; e.currentTarget.style.background = 'transparent'; }}
                                                >
                                                    Hakkımızda
                                                </a>
                                            </Link>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                ))}
            </Slider>
            <style jsx global>{`
                .slick-dots { bottom: 30px !important; }
                .slick-dots li.slick-active div { background: #dc2626 !important; width: 48px !important; }
                .slick-dots li { margin: 0 3px !important; }
            `}</style>
        </div>
    );
};

export default HeroSlider;
