import Image from "next/image";
import Link from "next/link";
import Slider from "react-slick";

const categories = [
    {
        id: 1,
        name: "Tül Perde",
        image: "/images/perderesim/perde-1.jpeg",
        description: "Hafif ve zarif tül perdeler"
    },
    {
        id: 2,
        name: "Stor Perde",
        image: "/images/perderesim/perde-2.jpeg",
        description: "Modern ve pratik stor perdeler"
    },
    {
        id: 3,
        name: "Zebra Perde",
        image: "/images/perderesim/perde-3.jpeg",
        description: "Işık kontrolü için ideal"
    },
    {
        id: 4,
        name: "Fon Perde",
        image: "/images/perderesim/perde-4.jpeg",
        description: "Şık ve dekoratif fon perdeler"
    },
    {
        id: 5,
        name: "Plise Perde",
        image: "/images/perderesim/perde-1.jpeg",
        description: "Estetik ve fonksiyonel plise perdeler"
    },
    {
        id: 6,
        name: "Jaluzi Perde",
        image: "/images/perderesim/perde-2.jpeg",
        description: "Klasik ve modern jaluzi çözümleri"
    },
    {
        id: 7,
        name: "Güneşlik",
        image: "/images/perderesim/perde-3.jpeg",
        description: "Güneş ışığını kontrol altına alın"
    },
    {
        id: 8,
        name: "Karartma Perde",
        image: "/images/perderesim/perde-4.jpeg",
        description: "Tam karanlık için ideal çözüm"
    },
    {
        id: 9,
        name: "Rustik Perde",
        image: "/images/perderesim/perde-1.jpeg",
        description: "Doğal ve rustik tarz perdeler"
    },
    {
        id: 10,
        name: "Briz Perde",
        image: "/images/perderesim/perde-2.jpeg",
        description: "Şık dikey briz perde modelleri"
    }
];

const arrowStyle = {
    position: 'absolute',
    top: '50%',
    transform: 'translateY(-50%)',
    zIndex: 10,
    width: '44px',
    height: '44px',
    borderRadius: '50%',
    backgroundColor: 'rgba(91, 74, 229, 0.9)',
    border: 'none',
    cursor: 'pointer',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    boxShadow: '0 2px 8px rgba(220,38,38,0.3)',
    transition: 'all 0.3s ease',
};

function SlickNextArrow(props) {
    const { onClick } = props;
    return (
        <button
            style={{ ...arrowStyle, right: '-22px' }}
            onClick={onClick}
            aria-label="Sonraki kategori"
            onMouseEnter={e => { e.currentTarget.style.backgroundColor = '#dc2626'; e.currentTarget.style.boxShadow = '0 4px 16px rgba(220,38,38,0.5)'; }}
            onMouseLeave={e => { e.currentTarget.style.backgroundColor = 'rgba(220,38,38,0.9)'; e.currentTarget.style.boxShadow = '0 2px 8px rgba(220,38,38,0.3)'; }}
        >
            <i className="fal fa-arrow-right" style={{ fontSize: '16px', color: '#fff' }}></i>
        </button>
    );
}

function SlickPrevArrow(props) {
    const { onClick } = props;
    return (
        <button
            style={{ ...arrowStyle, left: '-22px' }}
            onClick={onClick}
            aria-label="Önceki kategori"
            onMouseEnter={e => { e.currentTarget.style.backgroundColor = '#dc2626'; e.currentTarget.style.boxShadow = '0 4px 16px rgba(220,38,38,0.5)'; }}
            onMouseLeave={e => { e.currentTarget.style.backgroundColor = 'rgba(220,38,38,0.9)'; e.currentTarget.style.boxShadow = '0 2px 8px rgba(220,38,38,0.3)'; }}
        >
            <i className="fal fa-arrow-left" style={{ fontSize: '16px', color: '#fff' }}></i>
        </button>
    );
}

const ProductCategories = () => {

    const sliderSettings = {
        dots: false,
        infinite: true,
        speed: 500,
        slidesToShow: 4,
        slidesToScroll: 1,
        nextArrow: <SlickNextArrow />,
        prevArrow: <SlickPrevArrow />,
        responsive: [
            {
                breakpoint: 1200,
                settings: {
                    slidesToShow: 3,
                }
            },
            {
                breakpoint: 768,
                settings: {
                    slidesToShow: 2,
                }
            },
            {
                breakpoint: 480,
                settings: {
                    slidesToShow: 1,
                }
            }
        ]
    };

    return (
        <div className="axil-post-grid-area axil-section-gap bg-color-white">
            <div className="container">
                <div className="section-title">
                    <h2 className="title" style={{ textAlign: 'center', marginBottom: '40px' }}>
                        Ürün Kategorilerimiz
                    </h2>
                </div>
                <div style={{ position: 'relative', padding: '0 30px' }}>
                    <Slider {...sliderSettings}>
                        {categories.map((category) => (
                            <div key={category.id} style={{ padding: '0 10px' }}>
                                <div style={{ padding: '0 10px' }}>
                                    <div className="content-block image-rounded" style={{ marginBottom: '10px' }}>
                                        <div style={{
                                            position: 'relative',
                                            width: '100%',
                                            height: '250px',
                                            borderRadius: '10px',
                                            overflow: 'hidden'
                                        }}>
                                            <Link href="#">
                                                <a>
                                                    <Image
                                                        src={category.image}
                                                        alt={category.name}
                                                        layout="fill"
                                                        objectFit="cover"
                                                    />
                                                </a>
                                            </Link>
                                        </div>
                                        <div className="post-content" style={{ textAlign: 'center', padding: '15px 10px' }}>
                                            <h4 className="title" style={{ marginBottom: '6px', fontSize: '18px' }}>
                                                <Link href="#">
                                                    <a>{category.name}</a>
                                                </Link>
                                            </h4>
                                            <p style={{ color: '#666', fontSize: '13px' }}>
                                                {category.description}
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </Slider>
                </div>
            </div>
        </div>
    );
};

export default ProductCategories;
