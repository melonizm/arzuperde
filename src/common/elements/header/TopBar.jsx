import Link from 'next/link';

const TopBar = () => {
    return (
        <div style={{
            background: 'linear-gradient(90deg, #1a1a2e 0%, #16213e 100%)',
            color: '#fff',
            fontSize: '13px',
            padding: '8px 0',
            borderBottom: '1px solid rgba(255,255,255,0.1)',
        }}>
            <div className="container">
                <div className="row align-items-center">
                    <div className="col-lg-6 col-md-6 d-none d-md-block">
                        <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
                            <span style={{
                                background: 'linear-gradient(135deg, #e74c3c, #c0392b)',
                                padding: '3px 12px',
                                borderRadius: '3px',
                                fontWeight: '600',
                                fontSize: '12px',
                                animation: 'pulse 2s infinite',
                            }}>
                                🎉 Tüm Perdelerde %25&apos;e Varan İndirim!
                            </span>
                        </div>
                    </div>
                    <div className="col-lg-6 col-md-6">
                        <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '20px', alignItems: 'center', flexWrap: 'wrap' }}>
                            <a href="https://wa.me/905551234567" style={{
                                color: '#25D366',
                                textDecoration: 'none',
                                display: 'flex',
                                alignItems: 'center',
                                gap: '6px',
                                fontSize: '13px',
                                transition: 'opacity 0.3s',
                            }}>
                                <i className="fab fa-whatsapp"></i>
                                WhatsApp Destek
                            </a>
                            <Link href="/contact">
                                <a style={{
                                    color: 'rgba(255,255,255,0.8)',
                                    textDecoration: 'none',
                                    display: 'flex',
                                    alignItems: 'center',
                                    gap: '6px',
                                    fontSize: '13px',
                                }}>
                                    <i className="fas fa-phone-alt" style={{ fontSize: '11px' }}></i>
                                    0555 123 45 67
                                </a>
                            </Link>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default TopBar;
