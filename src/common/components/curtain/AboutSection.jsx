import Link from 'next/link';

const AboutSection = () => {
    const features = [
        { icon: 'fas fa-award', title: 'Kalite Garantisi', desc: 'A sınıfı kumaşlar ve malzemeler' },
        { icon: 'fas fa-shipping-fast', title: 'Hızlı Teslimat', desc: '3-5 iş günü içinde kapınızda' },
        { icon: 'fas fa-tools', title: 'Ücretsiz Montaj', desc: 'İstanbul içi ücretsiz montaj' },
        { icon: 'fas fa-headset', title: '7/24 Destek', desc: 'WhatsApp ve telefon desteği' },
    ];

    return (
        <div style={{ padding: '70px 0', background: '#fff' }}>
            <div className="container">
                <div className="row align-items-center">
                    <div className="col-lg-6" style={{ marginBottom: '30px' }}>
                        <div style={{ position: 'relative' }}>
                            <img
                                src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=600&h=400&fit=crop"
                                alt="Arzu Perde Showroom"
                                width={600}
                                height={400}
                                loading="lazy"
                                decoding="async"
                                style={{
                                    width: '100%', borderRadius: '20px',
                                    boxShadow: '0 16px 48px rgba(0,0,0,0.1)',
                                }}
                            />
                            <div style={{
                                position: 'absolute', bottom: '-16px', right: '-16px',
                                background: '#fff', borderRadius: '14px',
                                padding: '16px 24px', boxShadow: '0 4px 20px rgba(0,0,0,0.1)',
                                display: 'flex', alignItems: 'center', gap: '12px',
                            }}>
                                <div style={{
                                    width: '44px', height: '44px', borderRadius: '50%',
                                    background: '#fef2f2', display: 'flex',
                                    alignItems: 'center', justifyContent: 'center',
                                }}>
                                    <i className="fas fa-star" style={{ color: '#dc2626', fontSize: '18px' }}></i>
                                </div>
                                <div>
                                    <span style={{ fontSize: '22px', fontWeight: '800', color: '#1a1a2e', display: 'block', lineHeight: 1 }}>4.9</span>
                                    <span style={{ fontSize: '12px', color: '#595959' }}>Müşteri Memnuniyeti</span>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="col-lg-6">
                        <div style={{ paddingLeft: '20px' }}>
                            <span style={{
                                display: 'inline-block', padding: '6px 18px',
                                background: '#fef2f2', color: '#dc2626',
                                borderRadius: '20px', fontSize: '12px', fontWeight: '700',
                                letterSpacing: '1px', textTransform: 'uppercase', marginBottom: '12px',
                            }}>HAKKIMIZDA</span>
                            <h2 style={{ fontSize: '32px', fontWeight: '800', color: '#1a1a2e', marginBottom: '16px', lineHeight: '1.3' }}>
                                15 Yılı Aşan Tecrübe ile 
                                <span style={{ color: '#dc2626' }}> Perde Çözümleri</span>
                            </h2>
                            <p style={{ fontSize: '15px', color: '#666', lineHeight: '1.8', marginBottom: '24px' }}>
                                Arzu Perde olarak, evlerinize değer katan premium perde çözümleri sunuyoruz. 
                                Geniş ürün yelpazemiz, uygun fiyat politikamız ve deneyimli ekibimizle yanınızdayız.
                            </p>

                            <div className="row">
                                {features.map((f, i) => (
                                    <div className="col-sm-6" key={i} style={{ marginBottom: '16px' }}>
                                        <div style={{ display: 'flex', alignItems: 'flex-start', gap: '12px' }}>
                                            <div style={{
                                                width: '40px', height: '40px', borderRadius: '10px',
                                                background: '#fef2f2', display: 'flex',
                                                alignItems: 'center', justifyContent: 'center', flexShrink: 0,
                                            }}>
                                                <i className={f.icon} style={{ color: '#dc2626', fontSize: '16px' }}></i>
                                            </div>
                                            <div>
                                                <h5 style={{ fontSize: '14px', fontWeight: '700', color: '#1a1a2e', margin: '0 0 2px' }}>{f.title}</h5>
                                                <p style={{ fontSize: '13px', color: '#595959', margin: 0 }}>{f.desc}</p>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>

                            <Link href="/about">
                                <a style={{
                                    display: 'inline-flex', alignItems: 'center', gap: '8px',
                                    padding: '12px 28px', marginTop: '12px',
                                    background: '#dc2626', color: '#fff',
                                    borderRadius: '10px', fontWeight: '700', fontSize: '14px',
                                    textDecoration: 'none', transition: 'all 0.3s',
                                }}
                                    onMouseEnter={e => e.currentTarget.style.background = '#ef4444'}
                                    onMouseLeave={e => e.currentTarget.style.background = '#dc2626'}
                                >
                                    Daha Fazla Bilgi
                                    <i className="fas fa-arrow-right" style={{ fontSize: '12px' }}></i>
                                </a>
                            </Link>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default AboutSection;
