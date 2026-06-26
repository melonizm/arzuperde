import Link from 'next/link';
import HeadTitle from '../common/elements/head/HeadTitle';
import HeaderOne from '../common/elements/header/HeaderOne';
import FooterThree from '../common/elements/footer/FooterThree';
import { useStore } from '../common/utils/StoreContext';

export async function getStaticProps() {
    return { props: {} };
}

const CartPage = () => {
    const { cart, removeFromCart, updateCartQuantity, cartTotal, clearCart } = useStore();

    return (
        <>
            <HeadTitle pageTitle="Sepetim - Arzu Perde" />
            <HeaderOne />

            <main id="main-content">
            <div style={{
                background: 'linear-gradient(135deg, #1a1a2e 0%, #dc2626 100%)',
                padding: '50px 0', textAlign: 'center', color: '#fff',
            }}>
                <div className="container">
                    <h1 style={{ fontSize: '32px', fontWeight: '800' }}>Sepetim</h1>
                </div>
            </div>

            <div style={{ background: '#f8f8fc', minHeight: '50vh', padding: '40px 0' }}>
                <div className="container">
                    {cart.length === 0 ? (
                        <div style={{
                            textAlign: 'center', padding: '80px 20px',
                            background: '#fff', borderRadius: '16px',
                            boxShadow: '0 2px 12px rgba(0,0,0,0.04)',
                        }}>
                            <i className="fas fa-shopping-cart" style={{
                                fontSize: '80px', color: '#ddd', marginBottom: '24px',
                            }}></i>
                            <h3 style={{ color: '#333', marginBottom: '12px' }}>Sepetiniz Boş</h3>
                            <p style={{ color: '#888', marginBottom: '24px' }}>
                                Henüz sepetinize ürün eklemediniz
                            </p>
                            <Link href="/products">
                                <a style={{
                                    display: 'inline-block', padding: '14px 36px',
                                    background: 'linear-gradient(135deg, #dc2626, #ef4444)',
                                    color: '#fff', borderRadius: '30px',
                                    fontWeight: '700', fontSize: '15px',
                                    textDecoration: 'none',
                                }}>
                                    Alışverişe Başla
                                </a>
                            </Link>
                        </div>
                    ) : (
                        <div className="row">
                            <div className="col-lg-8">
                                <div style={{
                                    background: '#fff', borderRadius: '16px',
                                    boxShadow: '0 2px 12px rgba(0,0,0,0.04)',
                                    overflow: 'hidden',
                                }}>
                                    {/* Header */}
                                    <div style={{
                                        display: 'flex', justifyContent: 'space-between',
                                        alignItems: 'center', padding: '20px 24px',
                                        borderBottom: '1px solid #f0f0f0',
                                    }}>
                                        <h4 style={{ margin: 0, fontSize: '16px', fontWeight: '700' }}>
                                            Sepetteki Ürünler ({cart.length})
                                        </h4>
                                        <button onClick={clearCart} style={{
                                            background: 'none', border: 'none', color: '#e74c3c',
                                            fontSize: '13px', cursor: 'pointer', fontWeight: '600',
                                        }}>
                                            Sepeti Temizle
                                        </button>
                                    </div>

                                    {/* Items */}
                                    {cart.map((item, index) => (
                                        <div key={index} style={{
                                            display: 'flex', gap: '16px', padding: '20px 24px',
                                            borderBottom: '1px solid #f5f5f5',
                                            alignItems: 'center',
                                        }}>
                                            <div style={{
                                                width: '100px', height: '100px',
                                                borderRadius: '12px', overflow: 'hidden',
                                                flexShrink: 0, background: '#f5f5f5',
                                            }}>
                                                <img src={item.image} alt={item.name}
                                                    width={100} height={100} loading="lazy" decoding="async"
                                                    style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                                            </div>
                                            <div style={{ flex: 1, minWidth: 0 }}>
                                                <Link href={`/product/${item.id}`}>
                                                    <a style={{
                                                        fontSize: '15px', fontWeight: '600', color: '#333',
                                                        textDecoration: 'none',
                                                    }}>{item.name}</a>
                                                </Link>
                                                {item.options && (
                                                    <p style={{ fontSize: '13px', color: '#888', margin: '4px 0' }}>
                                                        {item.options.width && `En: ${item.options.width}`}
                                                        {item.options.height && ` | Boy: ${item.options.height}`}
                                                    </p>
                                                )}
                                                <p style={{ fontSize: '14px', fontWeight: '700', color: '#dc2626', margin: '4px 0 0' }}>
                                                    {item.price.toFixed(2)} TL
                                                </p>
                                            </div>
                                            <div style={{
                                                display: 'flex', alignItems: 'center',
                                                border: '1px solid #e0e0e0', borderRadius: '8px',
                                                overflow: 'hidden',
                                            }}>
                                                <button onClick={() => updateCartQuantity(index, item.quantity - 1)} style={{
                                                    width: '36px', height: '36px', border: 'none',
                                                    background: '#f8f8f8', cursor: 'pointer', fontSize: '16px',
                                                }}>−</button>
                                                <span style={{
                                                    width: '36px', textAlign: 'center',
                                                    fontSize: '14px', fontWeight: '600',
                                                }}>{item.quantity}</span>
                                                <button onClick={() => updateCartQuantity(index, item.quantity + 1)} style={{
                                                    width: '36px', height: '36px', border: 'none',
                                                    background: '#f8f8f8', cursor: 'pointer', fontSize: '16px',
                                                }}>+</button>
                                            </div>
                                            <span style={{
                                                fontWeight: '800', fontSize: '16px', color: '#333',
                                                minWidth: '90px', textAlign: 'right',
                                            }}>
                                                {(item.price * item.quantity).toFixed(2)} TL
                                            </span>
                                            <button onClick={() => removeFromCart(index)} style={{
                                                background: 'none', border: 'none', color: '#ccc',
                                                cursor: 'pointer', fontSize: '18px',
                                                transition: 'color 0.2s',
                                            }}
                                                onMouseEnter={e => e.currentTarget.style.color = '#e74c3c'}
                                                onMouseLeave={e => e.currentTarget.style.color = '#ccc'}
                                            >
                                                <i className="fas fa-trash-alt"></i>
                                            </button>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            {/* Summary */}
                            <div className="col-lg-4">
                                <div style={{
                                    background: '#fff', borderRadius: '16px',
                                    padding: '24px', position: 'sticky', top: '160px',
                                    boxShadow: '0 2px 12px rgba(0,0,0,0.04)',
                                }}>
                                    <h4 style={{ fontSize: '18px', fontWeight: '700', marginBottom: '20px' }}>
                                        Sipariş Özeti
                                    </h4>
                                    <div style={{
                                        display: 'flex', justifyContent: 'space-between',
                                        marginBottom: '12px', fontSize: '14px',
                                    }}>
                                        <span style={{ color: '#888' }}>Ara Toplam</span>
                                        <span style={{ fontWeight: '600' }}>{cartTotal.toFixed(2)} TL</span>
                                    </div>
                                    <div style={{
                                        display: 'flex', justifyContent: 'space-between',
                                        marginBottom: '12px', fontSize: '14px',
                                    }}>
                                        <span style={{ color: '#888' }}>Kargo</span>
                                        <span style={{ fontWeight: '600', color: '#10b981' }}>Ücretsiz</span>
                                    </div>
                                    <div style={{
                                        borderTop: '2px solid #f0f0f0', paddingTop: '16px',
                                        marginTop: '16px', display: 'flex',
                                        justifyContent: 'space-between',
                                    }}>
                                        <span style={{ fontSize: '18px', fontWeight: '700' }}>Toplam</span>
                                        <span style={{ fontSize: '24px', fontWeight: '800', color: '#dc2626' }}>
                                            {cartTotal.toFixed(2)} TL
                                        </span>
                                    </div>
                                    <button style={{
                                        width: '100%', padding: '16px', marginTop: '20px',
                                        background: 'linear-gradient(135deg, #dc2626, #ef4444)',
                                        color: '#fff', border: 'none', borderRadius: '12px',
                                        fontSize: '16px', fontWeight: '700', cursor: 'pointer',
                                        boxShadow: '0 4px 15px rgba(220,38,38,0.3)',
                                        transition: 'all 0.2s',
                                    }}
                                        onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-2px)'; e.currentTarget.style.boxShadow = '0 6px 20px rgba(220,38,38,0.4)'; }}
                                        onMouseLeave={e => { e.currentTarget.style.transform = 'none'; e.currentTarget.style.boxShadow = '0 4px 15px rgba(220,38,38,0.3)'; }}
                                    >
                                        <i className="fas fa-credit-card" style={{ marginRight: '10px' }}></i>
                                        Siparişi Tamamla
                                    </button>
                                    <Link href="/products">
                                        <a style={{
                                            display: 'block', textAlign: 'center',
                                            marginTop: '12px', color: '#dc2626',
                                            fontSize: '14px', fontWeight: '600',
                                            textDecoration: 'none',
                                        }}>
                                            <i className="fas fa-arrow-left" style={{ marginRight: '6px' }}></i>
                                            Alışverişe Devam Et
                                        </a>
                                    </Link>
                                </div>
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

export default CartPage;
