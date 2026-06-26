import React, { useState } from 'react';
import { useStore } from '../../utils/StoreContext';

const CartSidebar = () => {
    const { cart, cartOpen, setCartOpen, removeFromCart, updateCartQuantity, cartTotal, cartCount, clearCart } = useStore();

    return (
        <>
            {/* Overlay */}
            <div
                onClick={() => setCartOpen(false)}
                style={{
                    position: 'fixed',
                    top: 0,
                    left: 0,
                    width: '100%',
                    height: '100%',
                    background: 'rgba(0,0,0,0.5)',
                    zIndex: 9998,
                    opacity: cartOpen ? 1 : 0,
                    visibility: cartOpen ? 'visible' : 'hidden',
                    transition: 'all 0.3s ease',
                    backdropFilter: 'blur(4px)',
                }}
            />

            {/* Sidebar */}
            <div style={{
                position: 'fixed',
                top: 0,
                right: cartOpen ? 0 : '-420px',
                width: '400px',
                maxWidth: '90vw',
                height: '100vh',
                background: '#fff',
                zIndex: 9999,
                transition: 'right 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
                boxShadow: '-10px 0 40px rgba(0,0,0,0.15)',
                display: 'flex',
                flexDirection: 'column',
            }}>
                {/* Header */}
                <div style={{
                    padding: '20px 24px',
                    borderBottom: '1px solid #eee',
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    background: '#fafafa',
                }}>
                    <h4 style={{ margin: 0, fontSize: '18px', fontWeight: '700', color: '#1a1a2e' }}>
                        <i className="fas fa-shopping-bag" style={{ marginRight: '10px', color: '#dc2626' }}></i>
                        Sepetim ({cartCount})
                    </h4>
                    <button
                        onClick={() => setCartOpen(false)}
                        aria-label="Sepeti kapat"
                        style={{
                            background: 'none',
                            border: 'none',
                            fontSize: '22px',
                            cursor: 'pointer',
                            color: '#666',
                            width: '36px',
                            height: '36px',
                            borderRadius: '50%',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            transition: 'all 0.2s',
                        }}
                        onMouseEnter={e => e.currentTarget.style.background = '#f0f0f0'}
                        onMouseLeave={e => e.currentTarget.style.background = 'none'}
                    >
                        <i className="fal fa-times"></i>
                    </button>
                </div>

                {/* Cart Items */}
                <div style={{
                    flex: 1,
                    overflowY: 'auto',
                    padding: '16px 24px',
                }}>
                    {cart.length === 0 ? (
                        <div style={{
                            textAlign: 'center',
                            padding: '60px 20px',
                            color: '#999',
                        }}>
                            <i className="fas fa-shopping-cart" style={{ fontSize: '64px', marginBottom: '20px', color: '#ddd' }}></i>
                            <p style={{ fontSize: '16px', fontWeight: '500' }}>Sepetiniz boş</p>
                            <p style={{ fontSize: '14px' }}>Hemen alışverişe başlayın!</p>
                        </div>
                    ) : (
                        cart.map((item, index) => (
                            <div key={index} style={{
                                display: 'flex',
                                gap: '14px',
                                padding: '16px 0',
                                borderBottom: '1px solid #f0f0f0',
                                alignItems: 'flex-start',
                            }}>
                                <div style={{
                                    width: '80px',
                                    height: '80px',
                                    borderRadius: '8px',
                                    overflow: 'hidden',
                                    flexShrink: 0,
                                    background: '#f5f5f5',
                                }}>
                                    <img
                                        src={item.image}
                                        alt={item.name}
                                        width={80}
                                        height={80}
                                        loading="lazy"
                                        decoding="async"
                                        style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                                    />
                                </div>
                                <div style={{ flex: 1, minWidth: 0 }}>
                                    <h5 style={{
                                        margin: '0 0 4px',
                                        fontSize: '14px',
                                        fontWeight: '600',
                                        color: '#333',
                                        whiteSpace: 'nowrap',
                                        overflow: 'hidden',
                                        textOverflow: 'ellipsis',
                                    }}>{item.name}</h5>
                                    {item.options && (
                                        <p style={{ fontSize: '12px', color: '#888', margin: '0 0 8px' }}>
                                            {item.options.width && `En: ${item.options.width}`}
                                            {item.options.height && ` | Boy: ${item.options.height}`}
                                        </p>
                                    )}
                                    <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                                        <div style={{
                                            display: 'flex',
                                            alignItems: 'center',
                                            border: '1px solid #e0e0e0',
                                            borderRadius: '6px',
                                            overflow: 'hidden',
                                        }}>
                                            <button
                                                onClick={() => updateCartQuantity(index, item.quantity - 1)}
                                                style={{
                                                    width: '30px', height: '30px',
                                                    border: 'none', background: '#f8f8f8',
                                                    cursor: 'pointer', fontSize: '14px',
                                                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                                                }}
                                            >−</button>
                                            <span style={{
                                                width: '32px', textAlign: 'center',
                                                fontSize: '13px', fontWeight: '600',
                                            }}>{item.quantity}</span>
                                            <button
                                                onClick={() => updateCartQuantity(index, item.quantity + 1)}
                                                style={{
                                                    width: '30px', height: '30px',
                                                    border: 'none', background: '#f8f8f8',
                                                    cursor: 'pointer', fontSize: '14px',
                                                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                                                }}
                                            >+</button>
                                        </div>
                                        <span style={{
                                            fontWeight: '700',
                                            color: '#dc2626',
                                            fontSize: '14px',
                                        }}>
                                            {(item.price * item.quantity).toFixed(2)} TL
                                        </span>
                                    </div>
                                </div>
                                <button
                                    onClick={() => removeFromCart(index)}
                                    aria-label="Ürünü sepetten kaldır"
                                    style={{
                                        background: 'none',
                                        border: 'none',
                                        color: '#ccc',
                                        cursor: 'pointer',
                                        fontSize: '16px',
                                        padding: '4px',
                                        transition: 'color 0.2s',
                                    }}
                                    onMouseEnter={e => e.currentTarget.style.color = '#e74c3c'}
                                    onMouseLeave={e => e.currentTarget.style.color = '#ccc'}
                                >
                                    <i className="fas fa-trash-alt"></i>
                                </button>
                            </div>
                        ))
                    )}
                </div>

                {/* Footer */}
                {cart.length > 0 && (
                    <div style={{
                        padding: '20px 24px',
                        borderTop: '2px solid #f0f0f0',
                        background: '#fafafa',
                    }}>
                        <div style={{
                            display: 'flex',
                            justifyContent: 'space-between',
                            alignItems: 'center',
                            marginBottom: '16px',
                        }}>
                            <span style={{ fontSize: '16px', fontWeight: '600', color: '#333' }}>Toplam:</span>
                            <span style={{ fontSize: '22px', fontWeight: '800', color: '#dc2626' }}>
                                {cartTotal.toFixed(2)} TL
                            </span>
                        </div>
                        <button style={{
                            width: '100%',
                            padding: '14px',
                            background: 'linear-gradient(135deg, #dc2626, #ef4444)',
                            color: '#fff',
                            border: 'none',
                            borderRadius: '10px',
                            fontSize: '16px',
                            fontWeight: '700',
                            cursor: 'pointer',
                            marginBottom: '10px',
                            transition: 'transform 0.2s, box-shadow 0.2s',
                            boxShadow: '0 4px 15px rgba(220,38,38,0.3)',
                        }}
                            onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-1px)'; e.currentTarget.style.boxShadow = '0 6px 20px rgba(220,38,38,0.4)'; }}
                            onMouseLeave={e => { e.currentTarget.style.transform = 'none'; e.currentTarget.style.boxShadow = '0 4px 15px rgba(220,38,38,0.3)'; }}
                        >
                            <i className="fas fa-credit-card" style={{ marginRight: '8px' }}></i>
                            Siparişi Tamamla
                        </button>
                        <button
                            onClick={clearCart}
                            style={{
                                width: '100%',
                                padding: '10px',
                                background: 'transparent',
                                color: '#999',
                                border: '1px solid #e0e0e0',
                                borderRadius: '10px',
                                fontSize: '14px',
                                cursor: 'pointer',
                                transition: 'all 0.2s',
                            }}
                            onMouseEnter={e => { e.currentTarget.style.borderColor = '#e74c3c'; e.currentTarget.style.color = '#e74c3c'; }}
                            onMouseLeave={e => { e.currentTarget.style.borderColor = '#e0e0e0'; e.currentTarget.style.color = '#999'; }}
                        >
                            Sepeti Temizle
                        </button>
                    </div>
                )}
            </div>
        </>
    );
};

export default CartSidebar;
