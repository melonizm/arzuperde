import Link from 'next/link';

const ContactCTA = () => {
    return (
        <div style={{
            padding: '80px 0',
            background: 'linear-gradient(135deg, #1a1a2e 0%, #7f1d1d 50%, #dc2626 100%)',
            position: 'relative', overflow: 'hidden',
        }}>
            {/* Decorative circles */}
            <div style={{
                position: 'absolute', top: '-100px', right: '-100px',
                width: '300px', height: '300px', borderRadius: '50%',
                background: 'rgba(220,38,38,0.15)',
            }}></div>
            <div style={{
                position: 'absolute', bottom: '-80px', left: '-80px',
                width: '200px', height: '200px', borderRadius: '50%',
                background: 'rgba(220,38,38,0.1)',
            }}></div>

            <div className="container" style={{ position: 'relative', zIndex: 1 }}>
                <div className="row align-items-center">
                    <div className="col-lg-7" style={{ marginBottom: '30px' }}>
                        <span style={{
                            display: 'inline-block', padding: '6px 18px',
                            background: 'rgba(255,255,255,0.1)',
                            border: '1px solid rgba(255,255,255,0.2)',
                            borderRadius: '20px', fontSize: '12px', fontWeight: '700',
                            letterSpacing: '1px', textTransform: 'uppercase',
                            color: '#fff', marginBottom: '16px',
                        }}>ÜCRETSİZ ÖLÇÜM HİZMETİ</span>
                        <h2 style={{
                            fontSize: '36px', fontWeight: '800',
                            color: '#fff', marginBottom: '16px', lineHeight: '1.3',
                        }}>
                            Profesyonel Ekibimiz ile 
                            <span style={{ color: '#fca5a5' }}> Ücretsiz Keşif</span>
                        </h2>
                        <p style={{ fontSize: '16px', color: 'rgba(255,255,255,0.75)', lineHeight: '1.7', marginBottom: '28px' }}>
                            İstanbul genelinde ücretsiz ölçüm ve montaj hizmeti sunuyoruz. 
                            Hemen randevu alın, uzman ekibimiz evinize gelsin.
                        </p>
                        <div style={{ display: 'flex', gap: '16px', flexWrap: 'wrap', alignItems: 'center' }}>
                            <a href="https://wa.me/905551234567?text=Merhaba, ücretsiz ölçüm hizmeti hakkında bilgi almak istiyorum."
                                style={{
                                    display: 'inline-flex', alignItems: 'center', gap: '10px',
                                    padding: '16px 32px', background: '#25D366',
                                    color: '#fff', borderRadius: '30px',
                                    fontWeight: '700', fontSize: '16px', textDecoration: 'none',
                                    boxShadow: '0 4px 15px rgba(37,211,102,0.3)',
                                    transition: 'all 0.3s',
                                }}
                                onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-2px)'; e.currentTarget.style.boxShadow = '0 8px 25px rgba(37,211,102,0.4)'; }}
                                onMouseLeave={e => { e.currentTarget.style.transform = 'none'; e.currentTarget.style.boxShadow = '0 4px 15px rgba(37,211,102,0.3)'; }}
                            >
                                <i className="fab fa-whatsapp" style={{ fontSize: '20px' }}></i>
                                WhatsApp ile Randevu Al
                            </a>
                            <a href="tel:05551234567" style={{
                                display: 'inline-flex', alignItems: 'center', gap: '8px',
                                color: 'rgba(255,255,255,0.8)', textDecoration: 'none',
                                fontSize: '16px', fontWeight: '600',
                            }}>
                                <div style={{
                                    width: '44px', height: '44px', borderRadius: '50%',
                                    background: 'rgba(255,255,255,0.15)',
                                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                                }}>
                                    <i className="fas fa-phone-alt" style={{ fontSize: '16px', color: '#fff' }}></i>
                                </div>
                                0555 123 45 67
                            </a>
                        </div>
                    </div>
                    <div className="col-lg-5" style={{ textAlign: 'center' }}>
                        <div style={{
                            background: 'rgba(255,255,255,0.06)',
                            borderRadius: '20px', padding: '32px',
                            border: '1px solid rgba(255,255,255,0.1)',
                            backdropFilter: 'blur(10px)',
                        }}>
                            <div className="row">
                                {[
                                    { icon: 'fas fa-ruler-combined', num: 'Ücretsiz', label: 'Ölçüm' },
                                    { icon: 'fas fa-tools', num: 'Ücretsiz', label: 'Montaj' },
                                    { icon: 'fas fa-truck', num: 'Hızlı', label: 'Teslimat' },
                                    { icon: 'fas fa-undo', num: '14 Gün', label: 'İade' },
                                ].map((item, i) => (
                                    <div key={i} className="col-6" style={{ marginBottom: '20px' }}>
                                        <div style={{
                                            width: '48px', height: '48px', borderRadius: '12px',
                                            background: 'rgba(167,139,250,0.2)',
                                            display: 'flex', alignItems: 'center', justifyContent: 'center',
                                            margin: '0 auto 8px',
                                        }}>
                                            <i className={item.icon} style={{ color: '#fca5a5', fontSize: '18px' }}></i>
                                        </div>
                                        <span style={{ fontSize: '16px', fontWeight: '700', color: '#fff', display: 'block' }}>{item.num}</span>
                                        <span style={{ fontSize: '12px', color: 'rgba(255,255,255,0.6)' }}>{item.label}</span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ContactCTA;
