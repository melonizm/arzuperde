const TrustSection = () => {
    const items = [
        {
            icon: 'fas fa-shipping-fast',
            title: 'Ücretsiz Kargo',
            desc: '500 TL üzeri siparişlerde',
            color: '#10b981',
        },
        {
            icon: 'fas fa-shield-alt',
            title: 'Güvenli Ödeme',
            desc: '256-bit SSL koruma',
            color: '#3b82f6',
        },
        {
            icon: 'fas fa-credit-card',
            title: '12 Aya Varan Taksit',
            desc: 'Tüm kredi kartlarına',
            color: '#f59e0b',
        },
        {
            icon: 'fas fa-undo',
            title: 'Kolay İade',
            desc: '14 gün iade hakkı',
            color: '#ef4444',
        },
        {
            icon: 'fas fa-tools',
            title: 'Ücretsiz Montaj',
            desc: 'İstanbul içi ücretsiz',
            color: '#8b5cf6',
        },
        {
            icon: 'fas fa-headset',
            title: '7/24 Destek',
            desc: 'WhatsApp & telefon',
            color: '#06b6d4',
        },
    ];

    return (
        <div style={{ padding: '60px 0', background: '#f8f8fc' }}>
            <div className="container">
                <div style={{ textAlign: 'center', marginBottom: '40px' }}>
                    <span style={{
                        display: 'inline-block', padding: '6px 18px',
                        background: '#fff', color: '#dc2626',
                        borderRadius: '20px', fontSize: '12px', fontWeight: '700',
                        letterSpacing: '1px', textTransform: 'uppercase', marginBottom: '12px',
                    }}>NEDEN BİZ?</span>
                    <h2 style={{ fontSize: '32px', fontWeight: '800', color: '#1a1a2e' }}>
                        Güvenli Alışverişin Adresi
                    </h2>
                </div>
                <div className="row">
                    {items.map((item, i) => (
                        <div className="col-lg-2 col-md-4 col-6" key={i} style={{ marginBottom: '24px' }}>
                            <div style={{
                                textAlign: 'center', padding: '28px 16px',
                                background: '#fff', borderRadius: '14px',
                                boxShadow: '0 2px 12px rgba(0,0,0,0.03)',
                                height: '100%', transition: 'all 0.3s',
                                border: '1px solid #f0f0f0',
                            }}
                                onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-4px)'; e.currentTarget.style.borderColor = item.color; e.currentTarget.style.boxShadow = `0 8px 25px ${item.color}15`; }}
                                onMouseLeave={e => { e.currentTarget.style.transform = 'none'; e.currentTarget.style.borderColor = '#f0f0f0'; e.currentTarget.style.boxShadow = '0 2px 12px rgba(0,0,0,0.03)'; }}
                            >
                                <div style={{
                                    width: '52px', height: '52px', borderRadius: '14px',
                                    background: `${item.color}12`,
                                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                                    margin: '0 auto 14px',
                                }}>
                                    <i className={item.icon} style={{ fontSize: '22px', color: item.color }}></i>
                                </div>
                                <h5 style={{ fontSize: '14px', fontWeight: '700', color: '#1a1a2e', marginBottom: '4px' }}>{item.title}</h5>
                                <p style={{ fontSize: '12px', color: '#767676', margin: 0, lineHeight: '1.5' }}>{item.desc}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default TrustSection;
