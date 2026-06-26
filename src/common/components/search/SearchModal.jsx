import React, { useState, useEffect, useRef } from 'react';
import { useStore } from '../../utils/StoreContext';
import products from '../../../data/products/ProductData';
import Link from 'next/link';

const SearchModal = () => {
    const { searchOpen, setSearchOpen } = useStore();
    const [query, setQuery] = useState('');
    const inputRef = useRef(null);

    useEffect(() => {
        if (searchOpen && inputRef.current) {
            setTimeout(() => inputRef.current.focus(), 300);
        }
        if (!searchOpen) setQuery('');
    }, [searchOpen]);

    const filteredProducts = query.length >= 2
        ? products.filter(p =>
            p.name.toLowerCase().includes(query.toLowerCase()) ||
            p.categoryLabel.toLowerCase().includes(query.toLowerCase())
        )
        : [];

    return (
        <>
            <div
                onClick={() => setSearchOpen(false)}
                style={{
                    position: 'fixed', top: 0, left: 0, width: '100%', height: '100%',
                    background: 'rgba(0,0,0,0.6)', zIndex: 9998,
                    opacity: searchOpen ? 1 : 0,
                    visibility: searchOpen ? 'visible' : 'hidden',
                    transition: 'all 0.3s ease',
                    backdropFilter: 'blur(6px)',
                }}
            />
            <div style={{
                position: 'fixed',
                top: searchOpen ? '0' : '-100%',
                left: 0, width: '100%',
                background: '#fff',
                zIndex: 9999,
                transition: 'top 0.4s cubic-bezier(0.4,0,0.2,1)',
                boxShadow: '0 10px 40px rgba(0,0,0,0.15)',
                maxHeight: '80vh',
                overflowY: 'auto',
            }}>
                <div className="container" style={{ padding: '24px 15px' }}>
                    <div style={{
                        display: 'flex', alignItems: 'center', gap: '16px',
                        marginBottom: '20px',
                    }}>
                        <div style={{
                            flex: 1, display: 'flex', alignItems: 'center',
                            background: '#f5f5f5', borderRadius: '12px',
                            padding: '4px 16px', border: '2px solid #e0e0e0',
                            transition: 'border-color 0.3s',
                        }}>
                            <i className="fas fa-search" style={{ color: '#999', fontSize: '18px', marginRight: '12px' }}></i>
                            <input
                                ref={inputRef}
                                type="text"
                                value={query}
                                onChange={e => setQuery(e.target.value)}
                                placeholder="Ürün, kategori veya marka arayın..."
                                style={{
                                    flex: 1, border: 'none', background: 'transparent',
                                    padding: '14px 0', fontSize: '16px', outline: 'none',
                                    color: '#333',
                                }}
                            />
                            {query && (
                                <button onClick={() => setQuery('')} style={{
                                    background: 'none', border: 'none', cursor: 'pointer',
                                    color: '#999', fontSize: '16px', padding: '4px',
                                }}>
                                    <i className="fal fa-times"></i>
                                </button>
                            )}
                        </div>
                        <button onClick={() => setSearchOpen(false)} style={{
                            background: 'none', border: 'none', cursor: 'pointer',
                            color: '#666', fontSize: '14px', fontWeight: '600',
                            padding: '10px',
                        }}>İptal</button>
                    </div>

                    {query.length >= 2 && (
                        <div>
                            <p style={{ fontSize: '13px', color: '#888', marginBottom: '12px' }}>
                                {filteredProducts.length} sonuç bulundu
                            </p>
                            {filteredProducts.length > 0 ? (
                                <div style={{ display: 'grid', gap: '8px' }}>
                                    {filteredProducts.map(product => (
                                        <Link key={product.id} href={`/product/${product.id}`}>
                                            <a onClick={() => setSearchOpen(false)} style={{
                                                display: 'flex', alignItems: 'center', gap: '14px',
                                                padding: '12px', borderRadius: '10px',
                                                textDecoration: 'none', color: '#333',
                                                transition: 'background 0.2s',
                                                border: '1px solid #f0f0f0',
                                            }}
                                                onMouseEnter={e => e.currentTarget.style.background = '#fef2f2'}
                                                onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
                                            >
                                                <div style={{
                                                    width: '56px', height: '56px', borderRadius: '8px',
                                                    overflow: 'hidden', flexShrink: 0, background: '#f5f5f5',
                                                }}>
                                                    <img src={product.image} alt={product.name}
                                                        width={56} height={56} loading="lazy" decoding="async"
                                                        style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                                                </div>
                                                <div style={{ flex: 1, minWidth: 0 }}>
                                                    <h5 style={{
                                                        margin: '0 0 2px', fontSize: '14px', fontWeight: '600',
                                                        whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis',
                                                    }}>{product.name}</h5>
                                                    <span style={{ fontSize: '12px', color: '#888' }}>{product.categoryLabel}</span>
                                                </div>
                                                <div style={{ textAlign: 'right', flexShrink: 0 }}>
                                                    <span style={{ fontSize: '15px', fontWeight: '700', color: '#dc2626' }}>
                                                        {product.price.toFixed(2)} TL
                                                    </span>
                                                    {product.oldPrice && (
                                                        <span style={{
                                                            display: 'block', fontSize: '12px',
                                                            color: '#bbb', textDecoration: 'line-through',
                                                        }}>{product.oldPrice.toFixed(2)} TL</span>
                                                    )}
                                                </div>
                                            </a>
                                        </Link>
                                    ))}
                                </div>
                            ) : (
                                <div style={{
                                    textAlign: 'center', padding: '40px 20px', color: '#999',
                                }}>
                                    <i className="fas fa-search" style={{ fontSize: '40px', marginBottom: '12px', color: '#ddd' }}></i>
                                    <p>&quot;{query}&quot; için sonuç bulunamadı</p>
                                </div>
                            )}
                        </div>
                    )}

                    {query.length < 2 && (
                        <div>
                            <p style={{ fontSize: '13px', color: '#888', marginBottom: '12px' }}>Popüler Aramalar</p>
                            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                                {['Tül Perde', 'Fon Perde', 'Stor Perde', 'Zebra', 'Jaluzi', 'Rustik'].map(tag => (
                                    <button key={tag} onClick={() => setQuery(tag)} style={{
                                        padding: '8px 16px', borderRadius: '20px',
                                        border: '1px solid #e0e0e0', background: '#fff',
                                        fontSize: '13px', cursor: 'pointer', color: '#555',
                                        transition: 'all 0.2s',
                                    }}
                                        onMouseEnter={e => { e.currentTarget.style.background = '#dc2626'; e.currentTarget.style.color = '#fff'; e.currentTarget.style.borderColor = '#dc2626'; }}
                                        onMouseLeave={e => { e.currentTarget.style.background = '#fff'; e.currentTarget.style.color = '#555'; e.currentTarget.style.borderColor = '#e0e0e0'; }}
                                    >{tag}</button>
                                ))}
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </>
    );
};

export default SearchModal;
