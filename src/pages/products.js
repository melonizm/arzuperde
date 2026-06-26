import { useState, useEffect } from 'react';
import { useRouter } from 'next/router';
import HeadTitle from '../common/elements/head/HeadTitle';
import HeaderOne from '../common/elements/header/HeaderOne';
import FooterThree from '../common/elements/footer/FooterThree';
import ProductCard from '../common/components/product/ProductCard';
import products, { productCategories } from '../data/products/ProductData';
import Link from 'next/link';

export async function getStaticProps() {
    return { props: {} };
}

const Products = () => {
    const router = useRouter();
    const [activeCategory, setActiveCategory] = useState('all');
    const [sort, setSort] = useState('default');
    const [viewMode, setViewMode] = useState('grid');

    useEffect(() => {
        if (router.query.cat) {
            setActiveCategory(router.query.cat);
        }
    }, [router.query.cat]);

    let filtered = activeCategory === 'all'
        ? products
        : products.filter(p => p.category === activeCategory);

    if (sort === 'price-low') filtered = [...filtered].sort((a, b) => a.price - b.price);
    if (sort === 'price-high') filtered = [...filtered].sort((a, b) => b.price - a.price);
    if (sort === 'discount') filtered = [...filtered].sort((a, b) => b.discount - a.discount);
    if (sort === 'rating') filtered = [...filtered].sort((a, b) => (b.rating || 0) - (a.rating || 0));
    if (sort === 'newest') filtered = [...filtered].sort((a, b) => b.id - a.id);

    const activeCatData = productCategories.find(c => c.id === activeCategory);

    return (
        <>
            <HeadTitle 
                pageTitle={`${activeCatData ? activeCatData.name : 'Tüm Ürünler'} | Arzu Perde`} 
                pageDescription={activeCatData ? activeCatData.description : "Arzu Perde'nin geniş perde koleksiyonunu keşfedin. Tül, fon, stor, zebra ve jaluzi modelleri en uygun fiyatlarla."}
            />
            <HeaderOne />

            <main id="main-content">
            {/* Banner */}
            <div style={{
                position: 'relative', height: '280px', overflow: 'hidden',
            }}>
                <img
                    src={activeCatData?.image || "https://images.unsplash.com/photo-1616627547584-bf28cee262db?w=1600&h=400&fit=crop"}
                    alt="Ürünler"
                    width={1600}
                    height={280}
                    loading="eager"
                    decoding="async"
                    style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                />
                <div style={{
                    position: 'absolute', inset: 0,
                    background: 'linear-gradient(135deg, rgba(10,10,30,0.85) 0%, rgba(220,38,38,0.5) 100%)',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    flexDirection: 'column', color: '#fff', textAlign: 'center',
                }}>
                    <h1 style={{ fontSize: '36px', fontWeight: '800', marginBottom: '8px' }}>
                        {activeCatData ? activeCatData.name : 'Tüm Ürünler'}
                    </h1>
                    <p style={{ fontSize: '15px', opacity: 0.85 }}>
                        {activeCatData ? activeCatData.description : 'En geniş perde koleksiyonunu keşfedin'}
                    </p>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginTop: '16px', fontSize: '13px' }}>
                        <Link href="/"><a style={{ color: 'rgba(255,255,255,0.7)', textDecoration: 'none' }}>Ana Sayfa</a></Link>
                        <i className="fas fa-chevron-right" style={{ fontSize: '9px', opacity: 0.5 }}></i>
                        <span>Ürünler</span>
                        {activeCatData && (
                            <>
                                <i className="fas fa-chevron-right" style={{ fontSize: '9px', opacity: 0.5 }}></i>
                                <span>{activeCatData.name}</span>
                            </>
                        )}
                    </div>
                </div>
            </div>

            <div style={{ padding: '40px 0 60px', background: '#f8f8fc' }}>
                <div className="container">
                    <div className="row">
                        {/* Sidebar */}
                        <div className="col-lg-3" style={{ marginBottom: '30px' }}>
                            {/* Categories */}
                            <div style={{
                                background: '#fff', borderRadius: '14px',
                                padding: '24px', boxShadow: '0 2px 12px rgba(0,0,0,0.04)',
                                marginBottom: '20px',
                            }}>
                                <h4 style={{ fontSize: '16px', fontWeight: '700', marginBottom: '16px', color: '#1a1a2e' }}>
                                    <i className="fas fa-layer-group" style={{ marginRight: '8px', color: '#dc2626' }}></i>
                                    Kategoriler
                                </h4>
                                <button
                                    onClick={() => { setActiveCategory('all'); router.push('/products', undefined, { shallow: true }); }}
                                    style={{
                                        width: '100%', display: 'flex', alignItems: 'center', gap: '10px',
                                        padding: '10px 14px', marginBottom: '4px',
                                        border: 'none', borderRadius: '10px',
                                        background: activeCategory === 'all' ? '#fef2f2' : 'transparent',
                                        color: activeCategory === 'all' ? '#dc2626' : '#555',
                                        fontWeight: activeCategory === 'all' ? '700' : '500',
                                        fontSize: '14px', cursor: 'pointer',
                                        textAlign: 'left', transition: 'all 0.2s',
                                    }}
                                >
                                    <i className="fas fa-th" style={{ width: '18px' }}></i>
                                    Tümü
                                    <span style={{
                                        marginLeft: 'auto', fontSize: '12px',
                                        background: activeCategory === 'all' ? '#dc2626' : '#e5e7eb',
                                        color: activeCategory === 'all' ? '#fff' : '#888',
                                        padding: '2px 8px', borderRadius: '10px',
                                    }}>{products.length}</span>
                                </button>
                                {productCategories.map(cat => {
                                    const count = products.filter(p => p.category === cat.id).length;
                                    return (
                                        <button key={cat.id}
                                            onClick={() => { setActiveCategory(cat.id); router.push(`/products?cat=${cat.id}`, undefined, { shallow: true }); }}
                                            style={{
                                                width: '100%', display: 'flex', alignItems: 'center', gap: '10px',
                                                padding: '10px 14px', marginBottom: '4px',
                                                border: 'none', borderRadius: '10px',
                                                background: activeCategory === cat.id ? '#fef2f2' : 'transparent',
                                                color: activeCategory === cat.id ? '#dc2626' : '#555',
                                                fontWeight: activeCategory === cat.id ? '700' : '500',
                                                fontSize: '14px', cursor: 'pointer',
                                                textAlign: 'left', transition: 'all 0.2s',
                                            }}
                                        >
                                            <i className={cat.icon} style={{ width: '18px', fontSize: '13px' }}></i>
                                            {cat.name}
                                            <span style={{
                                                marginLeft: 'auto', fontSize: '12px',
                                                background: activeCategory === cat.id ? '#dc2626' : '#e5e7eb',
                                                color: activeCategory === cat.id ? '#fff' : '#888',
                                                padding: '2px 8px', borderRadius: '10px',
                                            }}>{count}</span>
                                        </button>
                                    );
                                })}
                            </div>

                            {/* Price Filter Display */}
                            <div style={{
                                background: '#fff', borderRadius: '14px',
                                padding: '24px', boxShadow: '0 2px 12px rgba(0,0,0,0.04)',
                                marginBottom: '20px',
                            }}>
                                <h4 style={{ fontSize: '16px', fontWeight: '700', marginBottom: '16px', color: '#1a1a2e' }}>
                                    <i className="fas fa-tag" style={{ marginRight: '8px', color: '#dc2626' }}></i>
                                    Fiyat Aralığı
                                </h4>
                                <div style={{
                                    display: 'flex', alignItems: 'center', gap: '8px',
                                    fontSize: '14px', color: '#888',
                                }}>
                                    <span style={{
                                        padding: '8px 14px', background: '#f5f5f5',
                                        borderRadius: '8px', flex: 1, textAlign: 'center',
                                    }}>59 ₺</span>
                                    <span>-</span>
                                    <span style={{
                                        padding: '8px 14px', background: '#f5f5f5',
                                        borderRadius: '8px', flex: 1, textAlign: 'center',
                                    }}>600 ₺</span>
                                </div>
                            </div>

                            {/* CTA */}
                            <div style={{
                                background: 'linear-gradient(135deg, #dc2626, #ef4444)',
                                borderRadius: '14px', padding: '28px 24px',
                                color: '#fff', textAlign: 'center',
                            }}>
                                <i className="fas fa-headset" style={{ fontSize: '28px', marginBottom: '12px', display: 'block' }}></i>
                                <h4 style={{ fontSize: '16px', fontWeight: '700', marginBottom: '6px' }}>Yardıma mı ihtiyacınız var?</h4>
                                <p style={{ fontSize: '13px', opacity: 0.85, marginBottom: '12px' }}>
                                    Uzman ekibimiz size yardımcı olsun
                                </p>
                                <a href="https://wa.me/905551234567" style={{
                                    display: 'inline-flex', alignItems: 'center', gap: '6px',
                                    padding: '10px 20px', background: 'rgba(255,255,255,0.2)',
                                    color: '#fff', borderRadius: '8px', fontSize: '13px',
                                    fontWeight: '700', textDecoration: 'none',
                                    border: '1px solid rgba(255,255,255,0.3)',
                                }}>
                                    <i className="fab fa-whatsapp"></i> WhatsApp
                                </a>
                            </div>
                        </div>

                        {/* Product Grid */}
                        <div className="col-lg-9">
                            {/* Toolbar */}
                            <div style={{
                                display: 'flex', justifyContent: 'space-between', alignItems: 'center',
                                marginBottom: '24px', flexWrap: 'wrap', gap: '12px',
                                background: '#fff', borderRadius: '14px', padding: '16px 20px',
                                boxShadow: '0 2px 12px rgba(0,0,0,0.04)',
                            }}>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                                    <span style={{ fontSize: '14px', color: '#888' }}>
                                        <strong style={{ color: '#1a1a2e' }}>{filtered.length}</strong> ürün bulundu
                                    </span>
                                </div>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                                    {/* Mobile Category Select */}
                                    <select
                                        className="d-lg-none"
                                        value={activeCategory}
                                        onChange={e => {
                                            setActiveCategory(e.target.value);
                                            if (e.target.value === 'all') {
                                                router.push('/products', undefined, { shallow: true });
                                            } else {
                                                router.push(`/products?cat=${e.target.value}`, undefined, { shallow: true });
                                            }
                                        }}
                                        style={{
                                            padding: '8px 14px', borderRadius: '8px',
                                            border: '1px solid #e5e7eb', fontSize: '13px',
                                            color: '#555', outline: 'none',
                                        }}
                                    >
                                        <option value="all">Tüm Kategoriler</option>
                                        {productCategories.map(cat => (
                                            <option key={cat.id} value={cat.id}>{cat.name}</option>
                                        ))}
                                    </select>
                                    <select
                                        value={sort}
                                        onChange={e => setSort(e.target.value)}
                                        style={{
                                            padding: '8px 14px', borderRadius: '8px',
                                            border: '1px solid #e5e7eb', fontSize: '13px',
                                            color: '#555', outline: 'none',
                                        }}
                                    >
                                        <option value="default">Varsayılan Sıralama</option>
                                        <option value="price-low">Fiyat: Düşükten Yükseğe</option>
                                        <option value="price-high">Fiyat: Yüksekten Düşüğe</option>
                                        <option value="discount">En Çok İndirimli</option>
                                        <option value="rating">En Yüksek Puan</option>
                                        <option value="newest">En Yeniler</option>
                                    </select>
                                    <div style={{ display: 'flex', gap: '4px' }}>
                                        <button
                                            onClick={() => setViewMode('grid')}
                                            style={{
                                                width: '36px', height: '36px', borderRadius: '8px',
                                                border: '1px solid #e5e7eb', background: viewMode === 'grid' ? '#dc2626' : '#fff',
                                                color: viewMode === 'grid' ? '#fff' : '#888',
                                                cursor: 'pointer', fontSize: '13px',
                                            }}
                                        ><i className="fas fa-th"></i></button>
                                        <button
                                            onClick={() => setViewMode('list')}
                                            style={{
                                                width: '36px', height: '36px', borderRadius: '8px',
                                                border: '1px solid #e5e7eb', background: viewMode === 'list' ? '#dc2626' : '#fff',
                                                color: viewMode === 'list' ? '#fff' : '#888',
                                                cursor: 'pointer', fontSize: '13px',
                                            }}
                                        ><i className="fas fa-list"></i></button>
                                    </div>
                                </div>
                            </div>

                            {/* Product List */}
                            {filtered.length === 0 ? (
                                <div style={{
                                    textAlign: 'center', padding: '80px 20px',
                                    background: '#fff', borderRadius: '14px',
                                }}>
                                    <i className="fas fa-search" style={{ fontSize: '48px', color: '#ddd', marginBottom: '16px', display: 'block' }}></i>
                                    <h4 style={{ fontSize: '18px', fontWeight: '700', color: '#1a1a2e', marginBottom: '8px' }}>
                                        Ürün bulunamadı
                                    </h4>
                                    <p style={{ fontSize: '14px', color: '#888' }}>Bu kategoride henüz ürün bulunmamaktadır.</p>
                                </div>
                            ) : (
                                <div className="row">
                                    {filtered.map(product => (
                                        <div className={viewMode === 'grid' ? 'col-lg-4 col-md-6 col-sm-6' : 'col-12'} key={product.id} style={{ marginBottom: '24px' }}>
                                            <ProductCard product={product} />
                                        </div>
                                    ))}
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </div>
            </main>

            <FooterThree />
        </>
    );
};

export default Products;
