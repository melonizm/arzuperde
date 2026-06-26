import { useState } from 'react';
import Link from 'next/link';
import HeadTitle from '../../common/elements/head/HeadTitle';
import HeaderOne from '../../common/elements/header/HeaderOne';
import FooterThree from '../../common/elements/footer/FooterThree';
import products from '../../data/products/ProductData';
import ProductCard from '../../common/components/product/ProductCard';
import { useStore } from '../../common/utils/StoreContext';

export async function getStaticPaths() {
    const paths = products.map(p => ({ params: { id: String(p.id) } }));
    return { paths, fallback: false };
}

export async function getStaticProps({ params }) {
    return { props: { id: params.id } };
}

const ProductDetail = ({ id }) => {
    const product = products.find(p => p.id === Number(id));
    const { addToCart, toggleFavorite, isFavorite } = useStore();
    const [selectedWidth, setSelectedWidth] = useState('');
    const [selectedHeight, setSelectedHeight] = useState('');
    const [selectedColor, setSelectedColor] = useState('');
    const [quantity, setQuantity] = useState(1);
    const [activeTab, setActiveTab] = useState('desc');
    const [mainImage, setMainImage] = useState(0);

    if (!product) return <div>Ürün bulunamadı</div>;

    // Initialize selections  
    if (!selectedWidth && product.options?.widths?.length > 0) {
        setTimeout(() => setSelectedWidth(product.options.widths[0]), 0);
    }
    if (!selectedHeight && product.options?.heights?.length > 0) {
        setTimeout(() => setSelectedHeight(product.options.heights[0]), 0);
    }
    if (!selectedColor && product.options?.colors?.length > 0) {
        setTimeout(() => setSelectedColor(product.options.colors[0]), 0);
    }

    const allImages = [product.image, ...(product.images || [])];
    const relatedProducts = products.filter(p => p.category === product.category && p.id !== product.id).slice(0, 4);
    const fav = isFavorite(product.id);

    const handleAddToCart = () => {
        addToCart(product, quantity, { width: selectedWidth, height: selectedHeight, color: selectedColor });
    };

    const selectStyle = {
        width: '100%', padding: '12px 16px',
        border: '2px solid #f0f0f0', borderRadius: '10px',
        fontSize: '14px', outline: 'none', background: '#fafafa',
        cursor: 'pointer', transition: 'border-color 0.3s',
    };

    return (
        <>
            <HeadTitle 
                pageTitle={`${product.name} | Arzu Perde`} 
                pageDescription={product.description}
            />
            <HeaderOne />

            <main id="main-content">
            {/* Breadcrumb */}
            <div style={{ background: '#f8f8fc', padding: '16px 0', borderBottom: '1px solid #f0f0f0' }}>
                <div className="container">
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '13px', color: '#888', flexWrap: 'wrap' }}>
                        <Link href="/"><a style={{ color: '#dc2626', textDecoration: 'none' }}>Ana Sayfa</a></Link>
                        <i className="fas fa-chevron-right" style={{ fontSize: '9px' }}></i>
                        <Link href="/products"><a style={{ color: '#dc2626', textDecoration: 'none' }}>Ürünler</a></Link>
                        <i className="fas fa-chevron-right" style={{ fontSize: '9px' }}></i>
                        <Link href={`/products?cat=${product.category}`}>
                            <a style={{ color: '#dc2626', textDecoration: 'none' }}>{product.categoryLabel}</a>
                        </Link>
                        <i className="fas fa-chevron-right" style={{ fontSize: '9px' }}></i>
                        <span style={{ color: '#333' }}>{product.name}</span>
                    </div>
                </div>
            </div>

            <div style={{ padding: '40px 0 60px', background: '#fff' }}>
                <div className="container">
                    <div className="row">
                        {/* Images */}
                        <div className="col-lg-6" style={{ marginBottom: '30px' }}>
                            {/* Main Image */}
                            <div style={{
                                position: 'relative', borderRadius: '16px',
                                overflow: 'hidden', background: '#f5f5f5',
                                height: '480px', marginBottom: '12px',
                            }}>
                                <img
                                    src={allImages[mainImage]}
                                    alt={product.name}
                                    width={600}
                                    height={480}
                                    loading="eager"
                                    decoding="async"
                                    style={{
                                        width: '100%', height: '100%',
                                        objectFit: 'cover',
                                        transition: 'transform 0.5s',
                                    }}
                                />
                                {product.discount > 0 && (
                                    <span style={{
                                        position: 'absolute', top: '16px', left: '16px',
                                        background: 'linear-gradient(135deg, #e74c3c, #c0392b)',
                                        color: '#fff', padding: '8px 16px',
                                        borderRadius: '10px', fontSize: '15px', fontWeight: '700',
                                    }}>%{product.discount} İndirim</span>
                                )}
                                {product.badge && (
                                    <span style={{
                                        position: 'absolute', top: '16px', right: '16px',
                                        background: product.badge === 'Premium' ? 'linear-gradient(135deg, #f59e0b, #d97706)' : '#dc2626',
                                        color: '#fff', padding: '6px 14px',
                                        borderRadius: '8px', fontSize: '12px', fontWeight: '700',
                                    }}>{product.badge}</span>
                                )}
                            </div>
                            {/* Thumbnails */}
                            {allImages.length > 1 && (
                                <div style={{ display: 'flex', gap: '8px' }}>
                                    {allImages.map((img, i) => (
                                        <button key={i}
                                            onClick={() => setMainImage(i)}
                                            style={{
                                                width: '80px', height: '80px',
                                                borderRadius: '10px', overflow: 'hidden',
                                                border: mainImage === i ? '3px solid #dc2626' : '3px solid transparent',
                                                cursor: 'pointer', padding: 0, background: '#f5f5f5',
                                                transition: 'border-color 0.2s',
                                            }}
                                        >
                                            <img src={img} alt="" width={80} height={80} loading="lazy" decoding="async" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                                        </button>
                                    ))}
                                </div>
                            )}
                        </div>

                        {/* Product Info */}
                        <div className="col-lg-6">
                            <div style={{ paddingLeft: '10px' }}>
                                <span style={{
                                    fontSize: '12px', color: '#dc2626',
                                    textTransform: 'uppercase', fontWeight: '700',
                                    letterSpacing: '1.5px',
                                }}>{product.categoryLabel}</span>

                                <h1 style={{
                                    fontSize: '30px', fontWeight: '800',
                                    color: '#1a1a2e', margin: '10px 0 12px',
                                    lineHeight: '1.3',
                                }}>{product.name}</h1>

                                {/* Ratings */}
                                {product.rating && (
                                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '20px' }}>
                                        <div style={{ display: 'flex', gap: '2px' }}>
                                            {[1,2,3,4,5].map(star => (
                                                <i key={star} className={star <= Math.floor(product.rating) ? 'fas fa-star' : 'far fa-star'}
                                                    style={{ fontSize: '14px', color: '#f59e0b' }}></i>
                                            ))}
                                        </div>
                                        <span style={{ fontSize: '14px', fontWeight: '600', color: '#333' }}>{product.rating}</span>
                                        <span style={{ fontSize: '13px', color: '#888' }}>({product.reviewCount} değerlendirme)</span>
                                    </div>
                                )}

                                <p style={{
                                    fontSize: '15px', color: '#666',
                                    lineHeight: '1.8', marginBottom: '24px',
                                }}>{product.description}</p>

                                {/* Price */}
                                <div style={{
                                    display: 'flex', alignItems: 'center', gap: '12px',
                                    marginBottom: '28px', padding: '20px 24px',
                                    background: 'linear-gradient(135deg, #f5f3ff, #ede9fe)',
                                    borderRadius: '14px',
                                }}>
                                    <span style={{ fontSize: '34px', fontWeight: '800', color: '#dc2626' }}>
                                        {product.price.toFixed(2)} ₺
                                    </span>
                                    {product.oldPrice && (
                                        <span style={{
                                            fontSize: '18px', color: '#bbb',
                                            textDecoration: 'line-through',
                                        }}>{product.oldPrice.toFixed(2)} ₺</span>
                                    )}
                                    {product.discount > 0 && (
                                        <span style={{
                                            background: '#fee2e2', color: '#dc2626',
                                            padding: '4px 12px', borderRadius: '6px',
                                            fontSize: '13px', fontWeight: '700',
                                        }}>
                                            {(product.oldPrice - product.price).toFixed(2)} ₺ Tasarruf
                                        </span>
                                    )}
                                </div>

                                {/* Color Options */}
                                {product.options?.colors?.length > 0 && (
                                    <div style={{ marginBottom: '20px' }}>
                                        <label style={{
                                            fontSize: '14px', fontWeight: '700',
                                            color: '#333', marginBottom: '10px', display: 'block',
                                        }}>
                                            Renk: <span style={{ fontWeight: '500', color: '#dc2626' }}>{selectedColor}</span>
                                        </label>
                                        <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                                            {product.options.colors.map(color => (
                                                <button key={color} onClick={() => setSelectedColor(color)} style={{
                                                    padding: '8px 18px', borderRadius: '8px',
                                                    border: selectedColor === color ? '2px solid #dc2626' : '2px solid #e0e0e0',
                                                    background: selectedColor === color ? '#f5f3ff' : '#fff',
                                                    fontSize: '13px', fontWeight: selectedColor === color ? '700' : '500',
                                                    color: selectedColor === color ? '#dc2626' : '#555',
                                                    cursor: 'pointer', transition: 'all 0.2s',
                                                }}>{color}</button>
                                            ))}
                                        </div>
                                    </div>
                                )}

                                {/* Width & Height */}
                                <div className="row">
                                    {product.options?.widths?.length > 0 && (
                                        <div className="col-6" style={{ marginBottom: '20px' }}>
                                            <label style={{ fontSize: '14px', fontWeight: '700', color: '#333', marginBottom: '8px', display: 'block' }}>
                                                <i className="fas fa-arrows-alt-h" style={{ marginRight: '6px', color: '#dc2626', fontSize: '12px' }}></i>
                                                En (Genişlik)
                                            </label>
                                            <select value={selectedWidth} onChange={e => setSelectedWidth(e.target.value)} style={{...selectStyle, ...(product.options.widths.length === 1 ? {opacity: 0.7, cursor: 'default'} : {})}}
                                                disabled={product.options.widths.length === 1}
                                                onFocus={e => e.target.style.borderColor = '#dc2626'}
                                                onBlur={e => e.target.style.borderColor = '#f0f0f0'}
                                            >
                                                {product.options.widths.map(w => <option key={w} value={w}>{w}</option>)}
                                            </select>
                                        </div>
                                    )}
                                    {product.options?.heights?.length > 0 && (
                                        <div className="col-6" style={{ marginBottom: '20px' }}>
                                            <label style={{ fontSize: '14px', fontWeight: '700', color: '#333', marginBottom: '8px', display: 'block' }}>
                                                <i className="fas fa-arrows-alt-v" style={{ marginRight: '6px', color: '#dc2626', fontSize: '12px' }}></i>
                                                Boy (Yükseklik)
                                            </label>
                                            <select value={selectedHeight} onChange={e => setSelectedHeight(e.target.value)} style={{...selectStyle, ...(product.options.heights.length === 1 ? {opacity: 0.7, cursor: 'default'} : {})}}
                                                disabled={product.options.heights.length === 1}
                                                onFocus={e => e.target.style.borderColor = '#dc2626'}
                                                onBlur={e => e.target.style.borderColor = '#f0f0f0'}
                                            >
                                                {product.options.heights.map(h => <option key={h} value={h}>{h}</option>)}
                                            </select>
                                        </div>
                                    )}
                                </div>

                                {/* Quantity + Add to Cart */}
                                <div style={{ display: 'flex', gap: '12px', alignItems: 'stretch', marginBottom: '20px' }}>
                                    <div style={{
                                        display: 'flex', alignItems: 'center',
                                        border: '2px solid #f0f0f0', borderRadius: '12px',
                                        overflow: 'hidden', flexShrink: 0,
                                    }}>
                                        <button onClick={() => setQuantity(Math.max(1, quantity - 1))} style={{
                                            width: '48px', height: '52px', border: 'none',
                                            background: '#fafafa', cursor: 'pointer', fontSize: '20px',
                                            fontWeight: '600', color: '#333',
                                        }}>−</button>
                                        <span style={{
                                            width: '48px', textAlign: 'center',
                                            fontSize: '16px', fontWeight: '700',
                                        }}>{quantity}</span>
                                        <button onClick={() => setQuantity(quantity + 1)} style={{
                                            width: '48px', height: '52px', border: 'none',
                                            background: '#fafafa', cursor: 'pointer', fontSize: '20px',
                                            fontWeight: '600', color: '#333',
                                        }}>+</button>
                                    </div>

                                    <button onClick={handleAddToCart} style={{
                                        flex: 1, padding: '14px 28px',
                                        background: 'linear-gradient(135deg, #dc2626, #ef4444)',
                                        color: '#fff', border: 'none', borderRadius: '12px',
                                        fontSize: '17px', fontWeight: '700', cursor: 'pointer',
                                        display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '10px',
                                        transition: 'all 0.3s',
                                        boxShadow: '0 4px 15px rgba(220,38,38,0.3)',
                                    }}
                                        onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-2px)'; e.currentTarget.style.boxShadow = '0 8px 25px rgba(220,38,38,0.4)'; }}
                                        onMouseLeave={e => { e.currentTarget.style.transform = 'none'; e.currentTarget.style.boxShadow = '0 4px 15px rgba(220,38,38,0.3)'; }}
                                    >
                                        <i className="fas fa-shopping-cart"></i>
                                        Sepete Ekle
                                    </button>

                                    <button onClick={() => toggleFavorite(product)} style={{
                                        width: '52px', height: '52px', borderRadius: '12px',
                                        border: '2px solid #f0f0f0', background: fav ? '#fee2e2' : '#fff',
                                        color: fav ? '#e74c3c' : '#ccc', fontSize: '20px',
                                        cursor: 'pointer', display: 'flex',
                                        alignItems: 'center', justifyContent: 'center',
                                        transition: 'all 0.3s', flexShrink: 0,
                                    }}>
                                        <i className={fav ? 'fas fa-heart' : 'far fa-heart'}></i>
                                    </button>
                                </div>

                                {/* Trust Icons */}
                                <div style={{
                                    display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '12px',
                                    padding: '20px 0', borderTop: '1px solid #f0f0f0',
                                }}>
                                    {[
                                        { icon: 'fas fa-truck', label: 'Ücretsiz Kargo', color: '#10b981' },
                                        { icon: 'fas fa-undo', label: 'Kolay İade', color: '#3b82f6' },
                                        { icon: 'fas fa-shield-alt', label: 'Güvenli Ödeme', color: '#f59e0b' },
                                    ].map((item, i) => (
                                        <div key={i} style={{
                                            textAlign: 'center', padding: '12px 8px',
                                            background: '#fafafa', borderRadius: '10px',
                                        }}>
                                            <i className={item.icon} style={{ fontSize: '16px', color: item.color, display: 'block', marginBottom: '4px' }}></i>
                                            <span style={{ fontSize: '11px', color: '#666', fontWeight: '600' }}>{item.label}</span>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Tabs */}
                    <div style={{ marginTop: '50px' }}>
                        <div style={{ display: 'flex', gap: '0', borderBottom: '2px solid #f0f0f0', marginBottom: '24px' }}>
                            {[
                                { id: 'desc', label: 'Açıklama' },
                                { id: 'features', label: 'Özellikler' },
                                { id: 'reviews', label: `Değerlendirmeler (${product.reviewCount || 0})` },
                            ].map(tab => (
                                <button key={tab.id}
                                    onClick={() => setActiveTab(tab.id)}
                                    style={{
                                        padding: '14px 24px', border: 'none',
                                        background: 'none', cursor: 'pointer',
                                        fontSize: '14px', fontWeight: '600',
                                        color: activeTab === tab.id ? '#dc2626' : '#888',
                                        borderBottom: activeTab === tab.id ? '3px solid #dc2626' : '3px solid transparent',
                                        marginBottom: '-2px', transition: 'all 0.3s',
                                    }}
                                >{tab.label}</button>
                            ))}
                        </div>

                        {activeTab === 'desc' && (
                            <div style={{ padding: '8px 0', maxWidth: '800px' }}>
                                <p style={{ fontSize: '15px', color: '#666', lineHeight: '1.9' }}>{product.description}</p>
                                <p style={{ fontSize: '15px', color: '#666', lineHeight: '1.9' }}>
                                    Bu ürün yüksek kalite kumaşlardan üretilmiştir. Profesyonel ekibimiz tarafından özenle hazırlanır ve paketlenir. 
                                    Sipariş sonrası 3-5 iş günü içinde kargoya verilir. Montaj hizmeti için lütfen iletişime geçin.
                                </p>
                            </div>
                        )}

                        {activeTab === 'features' && (
                            <div style={{ maxWidth: '600px' }}>
                                {product.features?.map((f, i) => (
                                    <div key={i} style={{
                                        display: 'flex', alignItems: 'center', gap: '12px',
                                        padding: '14px 0', borderBottom: '1px solid #f5f5f5',
                                    }}>
                                        <i className="fas fa-check-circle" style={{ color: '#10b981', fontSize: '16px' }}></i>
                                        <span style={{ fontSize: '14px', color: '#555' }}>{f}</span>
                                    </div>
                                ))}
                            </div>
                        )}

                        {activeTab === 'reviews' && (
                            <div style={{ maxWidth: '600px' }}>
                                <div style={{
                                    background: '#f8f8fc', borderRadius: '14px',
                                    padding: '24px', marginBottom: '24px',
                                    display: 'flex', alignItems: 'center', gap: '24px',
                                }}>
                                    <div style={{ textAlign: 'center' }}>
                                        <span style={{ fontSize: '40px', fontWeight: '800', color: '#1a1a2e', display: 'block' }}>{product.rating}</span>
                                        <div style={{ display: 'flex', gap: '2px', justifyContent: 'center', marginBottom: '4px' }}>
                                            {[1,2,3,4,5].map(s => (
                                                <i key={s} className="fas fa-star" style={{ fontSize: '12px', color: s <= Math.floor(product.rating) ? '#f59e0b' : '#ddd' }}></i>
                                            ))}
                                        </div>
                                        <span style={{ fontSize: '12px', color: '#888' }}>{product.reviewCount} yorum</span>
                                    </div>
                                    <div style={{ flex: 1 }}>
                                        {[5,4,3,2,1].map(star => (
                                            <div key={star} style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '4px' }}>
                                                <span style={{ fontSize: '12px', color: '#888', width: '12px' }}>{star}</span>
                                                <i className="fas fa-star" style={{ fontSize: '10px', color: '#f59e0b' }}></i>
                                                <div style={{ flex: 1, height: '6px', background: '#e5e7eb', borderRadius: '3px', overflow: 'hidden' }}>
                                                    <div style={{
                                                        height: '100%', borderRadius: '3px',
                                                        background: '#f59e0b',
                                                        width: star === 5 ? '70%' : star === 4 ? '20%' : star === 3 ? '8%' : '2%',
                                                    }}></div>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                                <p style={{ fontSize: '14px', color: '#888', textAlign: 'center' }}>
                                    Değerlendirme yapmak için ürünü satın almanız gerekmektedir.
                                </p>
                            </div>
                        )}
                    </div>

                    {/* Related Products */}
                    {relatedProducts.length > 0 && (
                        <div style={{ marginTop: '60px', paddingTop: '40px', borderTop: '1px solid #f0f0f0' }}>
                            <h3 style={{ fontSize: '24px', fontWeight: '800', marginBottom: '28px', color: '#1a1a2e' }}>
                                Benzer Ürünler
                            </h3>
                            <div className="row">
                                {relatedProducts.map(p => (
                                    <div className="col-lg-3 col-md-4 col-sm-6" key={p.id} style={{ marginBottom: '24px' }}>
                                        <ProductCard product={p} />
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}
                </div>
            </div>
            </main>

            <FooterThree />
        </>
    );
};

export default ProductDetail;
