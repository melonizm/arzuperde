import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link'
import MobileMenu from './MobileMenu';
import Nav from './Nav';
import TopBar from './TopBar';
import { useStore } from '../../utils/StoreContext';

const HeaderOne = ({ pClass }) => {
    const { setCartOpen, setAuthOpen, setSearchOpen, cartCount, cartTotal, user, favorites } = useStore();
    const [showMMenu, SetShowMMenu] = useState(false);
    const [sticky, setSticky] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setSticky(window.scrollY > 80);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const MobileShowHandler = () => SetShowMMenu(true);
    const MobileHideHandler = () => SetShowMMenu(false);

    return (
        <>
            <TopBar />
            <header className={`header axil-header ${pClass || ""}`} style={{
                position: sticky ? 'fixed' : 'relative',
                top: 0, left: 0, width: '100%',
                zIndex: 999,
                background: '#fff',
                boxShadow: sticky ? '0 2px 20px rgba(0,0,0,0.08)' : 'none',
                transition: 'box-shadow 0.3s ease',
            }}>
                {/* Main Header Row */}
                <div style={{ padding: '12px 0', borderBottom: '1px solid #f0f0f0' }}>
                    <div className="container">
                        <div className="row align-items-center">
                            {/* Logo */}
                            <div className="col-lg-2 col-md-3 col-4">
                                <div className="logo">
                                    <Link href="/">
                                        <a>
                                            <img
                                                className="dark-logo"
                                                width={141}
                                                height={37}
                                                src="/images/logo/arzuperdelogo.png"
                                                alt="Arzu Perde"
                                            />
                                        </a>
                                    </Link>
                                </div>
                            </div>

                            {/* Search Bar */}
                            <div className="col-lg-6 d-none d-lg-block">
                                <div
                                    onClick={() => setSearchOpen(true)}
                                    style={{
                                        display: 'flex', alignItems: 'center',
                                        background: '#f5f5f5',
                                        borderRadius: '10px',
                                        padding: '10px 20px',
                                        cursor: 'pointer',
                                        border: '1px solid #e8e8e8',
                                        transition: 'border-color 0.3s',
                                    }}
                                    onMouseEnter={e => e.currentTarget.style.borderColor = '#dc2626'}
                                    onMouseLeave={e => e.currentTarget.style.borderColor = '#e8e8e8'}
                                >
                                    <i className="fas fa-search" style={{ color: '#767676', marginRight: '12px' }}></i>
                                    <span style={{ color: '#767676', fontSize: '14px' }}>Ürün, kategori veya marka arayın...</span>
                                    <span style={{
                                        marginLeft: 'auto',
                                        background: '#dc2626', color: '#fff',
                                        padding: '6px 18px', borderRadius: '8px',
                                        fontSize: '13px', fontWeight: '600',
                                    }}>ARA</span>
                                </div>
                            </div>

                            {/* Right Icons */}
                            <div className="col-lg-4 col-md-9 col-8">
                                <div style={{
                                    display: 'flex', alignItems: 'center',
                                    justifyContent: 'flex-end', gap: '6px',
                                }}>
                                    {/* Mobile Search */}
                                    <button
                                        onClick={() => setSearchOpen(true)}
                                        className="d-lg-none"
                                        aria-label="Ürün ara"
                                        style={{
                                            background: 'none', border: 'none',
                                            cursor: 'pointer', padding: '8px 10px',
                                            fontSize: '18px', color: '#333',
                                        }}
                                    >
                                        <i className="fas fa-search"></i>
                                    </button>

                                    {/* Cart Button */}
                                    <button
                                        onClick={() => setCartOpen(true)}
                                        aria-label="Sepetim"
                                        style={{
                                            background: 'none', border: 'none',
                                            cursor: 'pointer', padding: '8px 12px',
                                            display: 'flex', alignItems: 'center', gap: '8px',
                                            position: 'relative', color: '#333',
                                            transition: 'color 0.2s',
                                        }}
                                        onMouseEnter={e => e.currentTarget.style.color = '#dc2626'}
                                        onMouseLeave={e => e.currentTarget.style.color = '#333'}
                                    >
                                        <div style={{ position: 'relative' }}>
                                            <i className="fas fa-shopping-bag" style={{ fontSize: '20px' }}></i>
                                            {cartCount > 0 && (
                                                <span style={{
                                                    position: 'absolute', top: '-8px', right: '-8px',
                                                    background: '#e74c3c', color: '#fff',
                                                    width: '18px', height: '18px',
                                                    borderRadius: '50%', fontSize: '10px',
                                                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                                                    fontWeight: '700',
                                                }}>{cartCount}</span>
                                            )}
                                        </div>
                                        <div className="d-none d-md-block" style={{ textAlign: 'left' }}>
                                            <span style={{ fontSize: '11px', color: '#595959', display: 'block', lineHeight: 1 }}>Sepetim</span>
                                            <span style={{ fontSize: '14px', fontWeight: '700', color: '#dc2626' }}>
                                                {cartTotal.toFixed(2)} TL
                                            </span>
                                        </div>
                                    </button>

                                    {/* Divider */}
                                    <div className="d-none d-md-block" style={{
                                        width: '1px', height: '30px',
                                        background: '#e0e0e0', margin: '0 4px',
                                    }}></div>

                                    {/* User Button */}
                                    <button
                                        onClick={() => setAuthOpen(true)}
                                        aria-label="Hesabım"
                                        style={{
                                            background: 'none', border: 'none',
                                            cursor: 'pointer', padding: '8px 10px',
                                            fontSize: '20px', color: '#333',
                                            transition: 'color 0.2s',
                                            position: 'relative',
                                        }}
                                        onMouseEnter={e => e.currentTarget.style.color = '#dc2626'}
                                        onMouseLeave={e => e.currentTarget.style.color = '#333'}
                                    >
                                        <i className={user ? 'fas fa-user-check' : 'far fa-user'}></i>
                                        {user && (
                                            <span style={{
                                                position: 'absolute', bottom: '4px', right: '6px',
                                                width: '8px', height: '8px', borderRadius: '50%',
                                                background: '#10b981', border: '2px solid #fff',
                                            }}></span>
                                        )}
                                    </button>

                                    {/* Favorites */}
                                    <button
                                        onClick={() => setAuthOpen(true)}
                                        className="d-none d-md-flex"
                                        aria-label="Favorilerim"
                                        style={{
                                            background: 'none', border: 'none',
                                            cursor: 'pointer', padding: '8px 10px',
                                            fontSize: '20px', color: '#333',
                                            position: 'relative',
                                            display: 'flex', alignItems: 'center',
                                            transition: 'color 0.2s',
                                        }}
                                        onMouseEnter={e => e.currentTarget.style.color = '#e74c3c'}
                                        onMouseLeave={e => e.currentTarget.style.color = '#333'}
                                    >
                                        <i className="far fa-heart"></i>
                                        {favorites.length > 0 && (
                                            <span style={{
                                                position: 'absolute', top: '2px', right: '4px',
                                                background: '#e74c3c', color: '#fff',
                                                width: '16px', height: '16px',
                                                borderRadius: '50%', fontSize: '9px',
                                                display: 'flex', alignItems: 'center', justifyContent: 'center',
                                                fontWeight: '700',
                                            }}>{favorites.length}</span>
                                        )}
                                    </button>

                                    {/* Mobile Hamburger */}
                                    <div className="hamburger-menu d-block d-xl-none" style={{ marginLeft: '4px' }}>
                                        <div className="hamburger-inner">
                                            <button className="icon" onClick={MobileShowHandler} aria-label="Menüyü aç" style={{ background: 'none', border: 'none', cursor: 'pointer', fontSize: '24px', color: '#333' }}>
                                                <i className="fal fa-bars" />
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Navigation Row - Desktop only */}
                <div className="d-none d-xl-block" style={{
                    background: '#fafafa',
                    borderBottom: '1px solid #f0f0f0',
                }}>
                    <div className="container">
                        <nav style={{ display: 'flex', justifyContent: 'center' }}>
                            <Nav />
                        </nav>
                    </div>
                </div>
            </header>

            {/* Sticky spacer */}
            {sticky && <div style={{ height: '140px' }}></div>}

            <MobileMenu menuShow={showMMenu} menuHide={MobileHideHandler} />
        </>
    )
}

export default HeaderOne;
