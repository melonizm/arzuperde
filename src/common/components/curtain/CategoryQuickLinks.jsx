import Link from 'next/link';
import { productCategories } from '../../../data/products/ProductData';

const CategoryQuickLinks = () => {
    return (
        <div style={{ padding: '60px 0 40px', background: '#fff' }}>
            <div className="container">
                <div style={{ textAlign: 'center', marginBottom: '40px' }}>
                    <span style={{
                        display: 'inline-block', padding: '6px 18px',
                        background: '#fef2f2', color: '#dc2626',
                        borderRadius: '20px', fontSize: '12px', fontWeight: '700',
                        letterSpacing: '1px', textTransform: 'uppercase', marginBottom: '12px',
                    }}>KATEGORİLER</span>
                    <h2 style={{ fontSize: '32px', fontWeight: '800', color: '#1a1a2e', margin: '0 0 8px' }}>
                        Öne Çıkan Kategoriler
                    </h2>
                    <p style={{ color: '#595959', fontSize: '15px', maxWidth: '500px', margin: '0 auto' }}>
                        İhtiyacınıza uygun perde çeşitlerini keşfedin
                    </p>
                </div>
                <div className="row">
                    {productCategories.map((cat, index) => (
                        <div className="col-lg-3 col-md-4 col-6" key={cat.id} style={{ marginBottom: '24px' }}>
                            <Link href={`/products?cat=${cat.id}`}>
                                <a style={{
                                    display: 'block',
                                    borderRadius: '16px',
                                    overflow: 'hidden',
                                    position: 'relative',
                                    height: '200px',
                                    textDecoration: 'none',
                                    boxShadow: '0 4px 16px rgba(0,0,0,0.08)',
                                    transition: 'all 0.4s ease',
                                }}
                                    onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-6px)'; e.currentTarget.style.boxShadow = '0 12px 40px rgba(0,0,0,0.15)'; }}
                                    onMouseLeave={e => { e.currentTarget.style.transform = 'none'; e.currentTarget.style.boxShadow = '0 4px 16px rgba(0,0,0,0.08)'; }}
                                >
                                    <img
                                        src={cat.image}
                                        alt={cat.name}
                                        width={400}
                                        height={200}
                                        loading="lazy"
                                        decoding="async"
                                        style={{
                                            width: '100%', height: '100%',
                                            objectFit: 'cover',
                                            transition: 'transform 0.6s ease',
                                        }}
                                        onMouseEnter={e => e.currentTarget.style.transform = 'scale(1.1)'}
                                        onMouseLeave={e => e.currentTarget.style.transform = 'scale(1)'}
                                    />
                                    <div style={{
                                        position: 'absolute', inset: 0,
                                        background: 'linear-gradient(to top, rgba(0,0,0,0.8) 0%, rgba(0,0,0,0.1) 60%)',
                                        display: 'flex', flexDirection: 'column',
                                        justifyContent: 'flex-end', padding: '20px',
                                    }}>
                                        <h4 style={{
                                            color: '#fff', fontSize: '16px', fontWeight: '700',
                                            margin: '0 0 4px',
                                        }}>
                                            <i className={cat.icon} style={{ marginRight: '8px', fontSize: '14px', color: '#fca5a5' }}></i>
                                            {cat.name}
                                        </h4>
                                        <p style={{
                                            color: 'rgba(255,255,255,0.7)', fontSize: '12px', margin: 0,
                                        }}>{cat.description}</p>
                                    </div>
                                </a>
                            </Link>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default CategoryQuickLinks;
