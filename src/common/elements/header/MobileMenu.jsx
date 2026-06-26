import React, { useState } from 'react';
import Link from 'next/link';

const MobileMenu = ({ menuShow, menuHide }) => {
    const [openSubmenu, setOpenSubmenu] = useState(null);

    const menuItems = [
        { label: 'Ana Sayfa', path: '/', icon: 'fas fa-home' },
        {
            label: 'Tül Perde', path: '/products?cat=tul-perde', icon: 'fas fa-wind',
            submenu: [
                { label: 'Düz Tül', path: '/products?cat=tul-perde' },
                { label: 'Kısa Tül', path: '/products?cat=tul-perde' },
                { label: 'Keten Tül', path: '/products?cat=tul-perde' },
                { label: 'S Pile Tül', path: '/products?cat=tul-perde' },
                { label: 'Tümünü Gör', path: '/products?cat=tul-perde' },
            ]
        },
        {
            label: 'Fon Perde', path: '/products?cat=fon-perde', icon: 'fas fa-th-large',
            submenu: [
                { label: 'Düz Fon', path: '/products?cat=fon-perde' },
                { label: 'Kadife Fon', path: '/products?cat=fon-perde' },
                { label: 'Blackout', path: '/products?cat=fon-perde' },
                { label: 'Tümünü Gör', path: '/products?cat=fon-perde' },
            ]
        },
        {
            label: 'Stor Perde', path: '/products?cat=stor-perde', icon: 'fas fa-bars',
            submenu: [
                { label: 'Düz Stor', path: '/products?cat=stor-perde' },
                { label: 'Zebra Perde', path: '/products?cat=stor-perde' },
                { label: 'Tümünü Gör', path: '/products?cat=stor-perde' },
            ]
        },
        { label: 'Jaluzi', path: '/products?cat=jaluzi-perde', icon: 'fas fa-grip-lines' },
        { label: 'Rustik', path: '/products?cat=rustik', icon: 'fas fa-tree' },
        { label: 'Katlama', path: '/products?cat=katlama-perde', icon: 'fas fa-layer-group' },
        { label: 'Plise', path: '/products?cat=plise', icon: 'fas fa-align-justify' },
        { label: 'Aksesuar', path: '/products?cat=aksesuar', icon: 'fas fa-ring' },
        { label: 'Tüm Ürünler', path: '/products', icon: 'fas fa-shopping-bag' },
        { label: 'Hakkımızda', path: '/about', icon: 'fas fa-info-circle' },
        { label: 'SSS', path: '/faq', icon: 'fas fa-question-circle' },
        { label: 'İletişim', path: '/contact', icon: 'fas fa-envelope' },
    ];

    return (
        <>
            {/* Overlay */}
            <div
                onClick={menuHide}
                style={{
                    position: 'fixed', inset: 0,
                    background: 'rgba(0,0,0,0.5)',
                    zIndex: 9998,
                    opacity: menuShow ? 1 : 0,
                    visibility: menuShow ? 'visible' : 'hidden',
                    transition: 'all 0.3s',
                    backdropFilter: 'blur(4px)',
                }}
            />

            {/* Menu Panel */}
            <div style={{
                position: 'fixed',
                top: 0, left: menuShow ? 0 : '-320px',
                width: '300px', height: '100vh',
                background: '#fff',
                zIndex: 9999,
                transition: 'left 0.35s cubic-bezier(0.4,0,0.2,1)',
                overflowY: 'auto',
                boxShadow: menuShow ? '10px 0 40px rgba(0,0,0,0.15)' : 'none',
            }}>
                {/* Header */}
                <div style={{
                    padding: '20px 20px',
                    background: 'linear-gradient(135deg, #dc2626, #ef4444)',
                    display: 'flex', justifyContent: 'space-between', alignItems: 'center',
                }}>
                    <span style={{ color: '#fff', fontSize: '18px', fontWeight: '700' }}>Menü</span>
                    <button onClick={menuHide} style={{
                        background: 'rgba(255,255,255,0.2)', border: 'none',
                        color: '#fff', width: '34px', height: '34px',
                        borderRadius: '50%', cursor: 'pointer', fontSize: '16px',
                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                    }}>
                        <i className="fal fa-times"></i>
                    </button>
                </div>

                {/* Items */}
                <div style={{ padding: '8px 0' }}>
                    {menuItems.map((item, index) => (
                        <div key={index}>
                            <div style={{
                                display: 'flex', alignItems: 'center',
                                borderBottom: '1px solid #f5f5f5',
                            }}>
                                <Link href={item.path}>
                                    <a onClick={menuHide} style={{
                                        flex: 1, display: 'flex', alignItems: 'center', gap: '12px',
                                        padding: '14px 20px', color: '#333',
                                        textDecoration: 'none', fontSize: '14px', fontWeight: '600',
                                        transition: 'all 0.2s',
                                    }}
                                        onMouseEnter={e => e.currentTarget.style.color = '#dc2626'}
                                        onMouseLeave={e => e.currentTarget.style.color = '#333'}
                                    >
                                        <i className={item.icon} style={{ width: '20px', textAlign: 'center', color: '#dc2626', fontSize: '14px' }}></i>
                                        {item.label}
                                    </a>
                                </Link>
                                {item.submenu && (
                                    <button
                                        onClick={() => setOpenSubmenu(openSubmenu === index ? null : index)}
                                        style={{
                                            background: 'none', border: 'none',
                                            padding: '14px 20px', cursor: 'pointer',
                                            color: '#999', fontSize: '12px',
                                        }}
                                    >
                                        <i className={`fas fa-chevron-${openSubmenu === index ? 'up' : 'down'}`}></i>
                                    </button>
                                )}
                            </div>
                            {item.submenu && openSubmenu === index && (
                                <div style={{ background: '#fafafa' }}>
                                    {item.submenu.map((sub, subIdx) => (
                                        <Link key={subIdx} href={sub.path}>
                                            <a onClick={menuHide} style={{
                                                display: 'block', padding: '10px 20px 10px 52px',
                                                color: '#666', textDecoration: 'none',
                                                fontSize: '13px', borderBottom: '1px solid #f0f0f0',
                                                transition: 'all 0.2s',
                                            }}
                                                onMouseEnter={e => { e.currentTarget.style.color = '#dc2626'; e.currentTarget.style.paddingLeft = '56px'; }}
                                                onMouseLeave={e => { e.currentTarget.style.color = '#666'; e.currentTarget.style.paddingLeft = '52px'; }}
                                            >
                                                {sub.label}
                                            </a>
                                        </Link>
                                    ))}
                                </div>
                            )}
                        </div>
                    ))}
                </div>

                {/* Bottom CTA */}
                <div style={{ padding: '20px', borderTop: '1px solid #f0f0f0' }}>
                    <a href="https://wa.me/905551234567" style={{
                        display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '10px',
                        padding: '14px', background: '#25D366', color: '#fff',
                        borderRadius: '10px', fontWeight: '700', fontSize: '14px',
                        textDecoration: 'none',
                    }}>
                        <i className="fab fa-whatsapp" style={{ fontSize: '18px' }}></i>
                        WhatsApp ile Yazın
                    </a>
                    <a href="tel:05551234567" style={{
                        display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '10px',
                        padding: '14px', marginTop: '8px',
                        background: '#fef2f2', color: '#dc2626',
                        borderRadius: '10px', fontWeight: '700', fontSize: '14px',
                        textDecoration: 'none',
                    }}>
                        <i className="fas fa-phone-alt"></i>
                        0555 123 45 67
                    </a>
                </div>
            </div>
        </>
    );
};

export default MobileMenu;