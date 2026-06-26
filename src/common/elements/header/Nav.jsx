import Link from 'next/link'
import { useState } from 'react';
import { productCategories } from '../../../data/products/ProductData';

const Nav = () => {
    const [activeDropdown, setActiveDropdown] = useState(null);

    const menuItems = [
        { label: 'Ana Sayfa', path: '/' },
        {
            label: 'Tül Perde', path: '/products?cat=tul-perde',
            submenu: [
                { label: 'Düz Tül', path: '/products?cat=tul-perde&sub=duz-tul' },
                { label: 'Kısa Tül', path: '/products?cat=tul-perde&sub=kisa-tul' },
                { label: 'Keten Tül', path: '/products?cat=tul-perde&sub=keten-tul' },
                { label: 'S Pile Tül', path: '/products?cat=tul-perde&sub=s-pile-tul' },
                { label: 'Tümünü Gör', path: '/products?cat=tul-perde' },
            ]
        },
        {
            label: 'Fon Perde', path: '/products?cat=fon-perde',
            submenu: [
                { label: 'Düz Fon Serisi', path: '/products?cat=fon-perde&sub=duz-fon' },
                { label: 'Kadife Fon', path: '/products?cat=fon-perde&sub=kadife-fon' },
                { label: 'Tümünü Gör', path: '/products?cat=fon-perde' },
            ]
        },
        {
            label: 'Stor Perde', path: '/products?cat=stor-perde',
            submenu: [
                { label: 'Düz Stor', path: '/products?cat=stor-perde&sub=duz-stor' },
                { label: 'Zebra Perde', path: '/products?cat=stor-perde&sub=zebra' },
                { label: 'Tümünü Gör', path: '/products?cat=stor-perde' },
            ]
        },
        { label: 'Jaluzi', path: '/products?cat=jaluzi-perde' },
        { label: 'Rustik', path: '/products?cat=rustik' },
        { label: 'Katlama', path: '/products?cat=katlama-perde' },
        { label: 'Aksesuar', path: '/products?cat=aksesuar' },
        { label: 'Hakkımızda', path: '/about' },
        { label: 'SSS', path: '/faq' },
        { label: 'İletişim', path: '/contact' },
    ];

    return (
        <ul style={{
            display: 'flex', listStyle: 'none', margin: 0, padding: 0,
            gap: '0', alignItems: 'center',
        }}>
            {menuItems.map((item, index) => (
                <li
                    key={index}
                    style={{ position: 'relative' }}
                    onMouseEnter={() => setActiveDropdown(index)}
                    onMouseLeave={() => setActiveDropdown(null)}
                >
                    <Link href={item.path}>
                        <a style={{
                            display: 'flex', alignItems: 'center', gap: '4px',
                            padding: '14px 14px',
                            fontSize: '13px', fontWeight: '600',
                            color: '#333', textDecoration: 'none',
                            textTransform: 'uppercase',
                            letterSpacing: '0.3px',
                            transition: 'color 0.2s',
                            whiteSpace: 'nowrap',
                        }}
                            onMouseEnter={e => e.currentTarget.style.color = '#dc2626'}
                            onMouseLeave={e => e.currentTarget.style.color = '#333'}
                        >
                            {item.label}
                            {item.submenu && (
                                <i className="fas fa-chevron-down" style={{ fontSize: '9px', opacity: 0.5 }}></i>
                            )}
                        </a>
                    </Link>

                    {/* Dropdown */}
                    {item.submenu && activeDropdown === index && (
                        <div style={{
                            position: 'absolute',
                            top: '100%', left: '0',
                            background: '#fff',
                            borderRadius: '0 0 10px 10px',
                            boxShadow: '0 10px 30px rgba(0,0,0,0.1)',
                            minWidth: '200px',
                            padding: '8px 0',
                            zIndex: 100,
                            animation: 'dropdownFade 0.2s ease',
                            border: '1px solid #f0f0f0',
                            borderTop: '2px solid #dc2626',
                        }}>
                            {item.submenu.map((sub, subIndex) => (
                                <Link key={subIndex} href={sub.path}>
                                    <a style={{
                                        display: 'block',
                                        padding: '10px 20px',
                                        fontSize: '13px',
                                        color: sub.label === 'Tümünü Gör' ? '#dc2626' : '#555',
                                        fontWeight: sub.label === 'Tümünü Gör' ? '700' : '500',
                                        textDecoration: 'none',
                                        transition: 'background 0.2s, padding-left 0.2s',
                                        borderBottom: subIndex < item.submenu.length - 1 ? '1px solid #f5f5f5' : 'none',
                                    }}
                                        onMouseEnter={e => { e.currentTarget.style.background = '#fef2f2'; e.currentTarget.style.paddingLeft = '24px'; }}
                                        onMouseLeave={e => { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.paddingLeft = '20px'; }}
                                    >
                                        {sub.label === 'Tümünü Gör' && <i className="fas fa-arrow-right" style={{ marginRight: '6px', fontSize: '10px' }}></i>}
                                        {sub.label}
                                    </a>
                                </Link>
                            ))}
                        </div>
                    )}
                </li>
            ))}
            <style jsx global>{`
                @keyframes dropdownFade {
                    from { opacity: 0; transform: translateY(-8px); }
                    to { opacity: 1; transform: translateY(0); }
                }
            `}</style>
        </ul>
    );
}

export default Nav;
