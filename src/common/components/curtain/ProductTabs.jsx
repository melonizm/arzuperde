import { useState } from 'react';
import products from '../../../data/products/ProductData';
import ProductCard from '../product/ProductCard';

const tabs = [
    { id: 'all', label: 'Tümü' },
    { id: 'tul-perde', label: 'Tül Perde' },
    { id: 'fon-perde', label: 'Fon Perde' },
    { id: 'stor-perde', label: 'Stor Perde' },
    { id: 'jaluzi-perde', label: 'Jaluzi' },
    { id: 'rustik', label: 'Rustik' },
    { id: 'katlama-perde', label: 'Katlama' },
];

const ProductTabs = () => {
    const [activeTab, setActiveTab] = useState('all');

    const filteredProducts = activeTab === 'all'
        ? products.slice(0, 8)
        : products.filter(p => p.category === activeTab);

    return (
        <div style={{
            padding: '60px 0',
            background: '#f8f8fc',
        }}>
            <div className="container">
                <h2 style={{
                    textAlign: 'center', marginBottom: '12px',
                    fontSize: '28px', fontWeight: '700', color: '#1a1a2e',
                }}>
                    Ürünlerimiz
                </h2>
                <p style={{
                    textAlign: 'center', color: '#595959', fontSize: '15px',
                    marginBottom: '32px',
                }}>
                    En çok satan ve indirimli ürünlerimizi keşfedin
                </p>

                {/* Tabs - using spans instead of buttons to avoid CSS conflicts */}
                <div style={{
                    textAlign: 'center',
                    marginBottom: '36px',
                    padding: '0 16px',
                }}>
                    {tabs.map(tab => (
                        <span
                            key={tab.id}
                            onClick={() => setActiveTab(tab.id)}
                            onKeyDown={e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); setActiveTab(tab.id); }}}
                            role="button"
                            tabIndex={0}
                            style={{
                                display: 'inline-block',
                                padding: '10px 24px',
                                margin: '4px',
                                borderRadius: '25px',
                                border: activeTab === tab.id ? '2px solid transparent' : '1px solid #ddd',
                                background: activeTab === tab.id
                                    ? 'linear-gradient(135deg, #dc2626, #ef4444)' : '#fff',
                                color: activeTab === tab.id ? '#fff' : '#555',
                                fontSize: '13px', fontWeight: '600',
                                cursor: 'pointer',
                                transition: 'all 0.3s ease',
                                boxShadow: activeTab === tab.id ? '0 4px 15px rgba(220,38,38,0.3)' : 'none',
                                userSelect: 'none',
                            }}
                            onMouseEnter={e => {
                                if (activeTab !== tab.id) {
                                    e.currentTarget.style.borderColor = '#dc2626';
                                    e.currentTarget.style.color = '#dc2626';
                                }
                            }}
                            onMouseLeave={e => {
                                if (activeTab !== tab.id) {
                                    e.currentTarget.style.borderColor = '#ddd';
                                    e.currentTarget.style.color = '#555';
                                }
                            }}
                        >
                            {tab.label}
                        </span>
                    ))}
                </div>

                {/* Product Grid */}
                <div className="row">
                    {filteredProducts.map(product => (
                        <div className="col-lg-3 col-md-4 col-sm-6 col-12" key={product.id}
                            style={{ marginBottom: '24px' }}>
                            <ProductCard product={product} />
                        </div>
                    ))}
                </div>

                {filteredProducts.length === 0 && (
                    <div style={{ textAlign: 'center', padding: '40px 20px', color: '#767676' }}>
                        <i className="fas fa-box-open" style={{ fontSize: '48px', marginBottom: '16px', color: '#ddd' }}></i>
                        <p>Bu kategoride henüz ürün bulunmuyor</p>
                    </div>
                )}

                {/* View All Button */}
                <div style={{ textAlign: 'center', marginTop: '16px' }}>
                    <a href="/products" style={{
                        display: 'inline-flex', alignItems: 'center', gap: '8px',
                        padding: '14px 36px',
                        background: 'transparent',
                        color: '#dc2626',
                        border: '2px solid #dc2626',
                        borderRadius: '30px',
                        fontSize: '14px', fontWeight: '700',
                        textDecoration: 'none',
                        transition: 'all 0.3s',
                    }}
                        onMouseEnter={e => { e.currentTarget.style.background = '#dc2626'; e.currentTarget.style.color = '#fff'; }}
                        onMouseLeave={e => { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.color = '#dc2626'; }}
                    >
                        Tüm Ürünleri Görüntüle
                        <i className="fas fa-arrow-right" style={{ fontSize: '12px' }}></i>
                    </a>
                </div>
            </div>
        </div>
    );
};

export default ProductTabs;
