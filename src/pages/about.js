import HeadTitle from "../common/elements/head/HeadTitle";
import HeaderOne from "../common/elements/header/HeaderOne";
import FooterThree from "../common/elements/footer/FooterThree";
import Link from 'next/link';

export async function getStaticProps() {
    return { props: {} };
}

const About = () => {
    const stats = [
        { number: '15+', label: 'Yıllık Tecrübe' },
        { number: '50.000+', label: 'Mutlu Müşteri' },
        { number: '1.000+', label: 'Ürün Çeşidi' },
        { number: '25+', label: 'Uzman Ekip' },
    ];

    const team = [
        { name: 'Arzu Yılmaz', role: 'Kurucu & Genel Müdür', image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=300&h=300&fit=crop' },
        { name: 'Mehmet Demir', role: 'Satış Müdürü', image: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=300&h=300&fit=crop' },
        { name: 'Elif Kaya', role: 'Tasarım Uzmanı', image: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=300&h=300&fit=crop' },
        { name: 'Can Aksoy', role: 'Montaj Ekip Lideri', image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&h=300&fit=crop' },
    ];

    const values = [
        { icon: 'fas fa-gem', title: 'Kalite', desc: 'Yalnızca A sınıfı kumaşlar ve malzemeler kullanıyoruz. Her ürünümüz sıkı kalite kontrolden geçer.' },
        { icon: 'fas fa-handshake', title: 'Güven', desc: 'Müşteri memnuniyeti odaklı çalışıyoruz. Satış sonrası destek ve garanti sunuyoruz.' },
        { icon: 'fas fa-palette', title: 'Tasarım', desc: 'Trendleri yakından takip eder, evlere özel tasarım danışmanlığı sunarız.' },
        { icon: 'fas fa-pound-sign', title: 'Uygun Fiyat', desc: 'Aracısız alımlarla maliyeti düşürür, avantajı müşterilerimize yansıtırız.' },
    ];

    const timeline = [
        { year: '2009', title: 'Kuruluş', desc: 'Arzu Perde, küçük bir atölyede hayallerle başladı.' },
        { year: '2012', title: 'İlk Mağaza', desc: 'İlk perakende mağazamızı açarak müşterilerimize doğrudan hizmet sunmaya başladık.' },
        { year: '2016', title: 'Online Satış', desc: 'E-ticaret dünyasına adım atarak tüm Türkiye\'ye ulaştık.' },
        { year: '2020', title: 'Genişleme', desc: 'Ürün yelpazemizi genişlettik, kurumsal satışlara başladık.' },
        { year: '2024', title: 'Bugün', desc: '50.000+ mutlu müşteri, 1.000+ ürün ve sürekli büyüyen ekibimizle hizmetinizdeyiz.' },
    ];

    return (
        <>
            <HeadTitle 
                pageTitle="Hakkımızda | Arzu Perde" 
                pageDescription="Yılların tecrübesiyle Arzu Perde olarak evinize ve işyerinize en uygun perde çözümlerini sunuyoruz. Ücretsiz ölçüm ve montaj."
            />
            <HeaderOne />

            <main id="main-content">
            <div style={{
                position: 'relative', height: '400px', overflow: 'hidden',
            }}>
                <img src="https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=1600&h=500&fit=crop"
                    alt="Hakkımızda" width={1600} height={400} loading="eager" decoding="async"
                    style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                <div style={{
                    position: 'absolute', inset: 0,
                    background: 'linear-gradient(135deg, rgba(10,10,30,0.85) 0%, rgba(220,38,38,0.5) 100%)',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    flexDirection: 'column', color: '#fff', textAlign: 'center',
                }}>
                    <span style={{
                        padding: '6px 18px', background: 'rgba(220,38,38,0.3)',
                        border: '1px solid rgba(220,38,38,0.5)', borderRadius: '20px',
                        fontSize: '12px', fontWeight: '700', letterSpacing: '1px',
                        textTransform: 'uppercase', marginBottom: '16px',
                    }}>ARZU PERDE</span>
                    <h1 style={{ fontSize: '42px', fontWeight: '800', marginBottom: '12px' }}>Hakkımızda</h1>
                    <p style={{ fontSize: '17px', opacity: 0.85, maxWidth: '500px' }}>
                        15 yılı aşan tecrübemizle perde sektörünün güvenilir adresi
                    </p>
                </div>
            </div>

            {/* Story */}
            <div style={{ padding: '80px 0', background: '#fff' }}>
                <div className="container">
                    <div className="row align-items-center">
                        <div className="col-lg-6" style={{ marginBottom: '30px' }}>
                            <div style={{ position: 'relative' }}>
                                <img src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=600&h=400&fit=crop"
                                    alt="Arzu Perde Showroom" width={600} height={400} loading="lazy" decoding="async"
                                    style={{
                                        width: '100%', borderRadius: '20px',
                                        boxShadow: '0 20px 60px rgba(0,0,0,0.1)',
                                    }} />
                                <div style={{
                                    position: 'absolute', bottom: '-20px', right: '-20px',
                                    width: '140px', height: '140px', borderRadius: '20px',
                                    background: 'linear-gradient(135deg, #dc2626, #ef4444)',
                                    display: 'flex', flexDirection: 'column',
                                    alignItems: 'center', justifyContent: 'center',
                                    color: '#fff', boxShadow: '0 10px 30px rgba(220,38,38,0.3)',
                                }}>
                                    <span style={{ fontSize: '36px', fontWeight: '800', lineHeight: 1 }}>15</span>
                                    <span style={{ fontSize: '13px', fontWeight: '600', opacity: 0.9 }}>Yıllık</span>
                                    <span style={{ fontSize: '13px', fontWeight: '600', opacity: 0.9 }}>Tecrübe</span>
                                </div>
                            </div>
                        </div>
                        <div className="col-lg-6">
                            <div style={{ paddingLeft: '20px' }}>
                                <span style={{
                                    display: 'inline-block', padding: '6px 18px',
                                    background: '#fef2f2', color: '#dc2626',
                                    borderRadius: '20px', fontSize: '12px', fontWeight: '700',
                                    letterSpacing: '1px', textTransform: 'uppercase', marginBottom: '16px',
                                }}>HİKAYEMİZ</span>
                                <h2 style={{ fontSize: '32px', fontWeight: '800', color: '#1a1a2e', marginBottom: '20px' }}>
                                    Bir Tutku Hikayesi
                                </h2>
                                <p style={{ fontSize: '15px', color: '#666', lineHeight: '1.8', marginBottom: '16px' }}>
                                    2009 yılında küçük bir atölyede başlayan Arzu Perde, bugün Türkiye&apos;nin önde gelen perde markalarından biri haline gelmiştir. Kaliteden ödün vermeden, uygun fiyat politikamızla binlerce eve dokunuyoruz.
                                </p>
                                <p style={{ fontSize: '15px', color: '#666', lineHeight: '1.8', marginBottom: '24px' }}>
                                    Geniş ürün yelpazemiz, profesyonel montaj ekibimiz ve satış sonrası hizmet anlayışımızla müşterilerimize eksiksiz bir alışveriş deneyimi sunuyoruz. Her geçen gün büyüyen ailemize siz de katılın.
                                </p>
                                <div style={{ display: 'flex', gap: '32px', flexWrap: 'wrap' }}>
                                    {stats.map((stat, i) => (
                                        <div key={i} style={{ textAlign: 'center' }}>
                                            <span style={{ fontSize: '28px', fontWeight: '800', color: '#dc2626', display: 'block' }}>
                                                {stat.number}
                                            </span>
                                            <span style={{ fontSize: '13px', color: '#888' }}>{stat.label}</span>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Values */}
            <div style={{ padding: '80px 0', background: '#f8f8fc' }}>
                <div className="container">
                    <div style={{ textAlign: 'center', marginBottom: '48px' }}>
                        <span style={{
                            display: 'inline-block', padding: '6px 18px',
                            background: '#fff', color: '#dc2626',
                            borderRadius: '20px', fontSize: '12px', fontWeight: '700',
                            textTransform: 'uppercase', marginBottom: '12px',
                        }}>DEĞERLERİMİZ</span>
                        <h2 style={{ fontSize: '32px', fontWeight: '800', color: '#1a1a2e' }}>Neden Arzu Perde?</h2>
                    </div>
                    <div className="row">
                        {values.map((v, i) => (
                            <div className="col-lg-3 col-md-6" key={i} style={{ marginBottom: '24px' }}>
                                <div style={{
                                    background: '#fff', borderRadius: '16px', padding: '36px 24px',
                                    textAlign: 'center', height: '100%',
                                    boxShadow: '0 2px 12px rgba(0,0,0,0.04)',
                                    transition: 'all 0.3s',
                                    border: '1px solid #f0f0f0',
                                }}
                                    onMouseEnter={e => { e.currentTarget.style.borderColor = '#dc2626'; e.currentTarget.style.transform = 'translateY(-4px)'; e.currentTarget.style.boxShadow = '0 12px 40px rgba(220,38,38,0.1)'; }}
                                    onMouseLeave={e => { e.currentTarget.style.borderColor = '#f0f0f0'; e.currentTarget.style.transform = 'none'; e.currentTarget.style.boxShadow = '0 2px 12px rgba(0,0,0,0.04)'; }}
                                >
                                    <div style={{
                                        width: '64px', height: '64px', borderRadius: '16px',
                                        background: '#fef2f2', display: 'flex',
                                        alignItems: 'center', justifyContent: 'center',
                                        margin: '0 auto 20px',
                                    }}>
                                        <i className={v.icon} style={{ fontSize: '24px', color: '#dc2626' }}></i>
                                    </div>
                                    <h4 style={{ fontSize: '18px', fontWeight: '700', marginBottom: '10px', color: '#1a1a2e' }}>{v.title}</h4>
                                    <p style={{ fontSize: '14px', color: '#888', lineHeight: '1.7', margin: 0 }}>{v.desc}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* Timeline */}
            <div style={{ padding: '80px 0', background: '#fff' }}>
                <div className="container">
                    <div style={{ textAlign: 'center', marginBottom: '48px' }}>
                        <span style={{
                            display: 'inline-block', padding: '6px 18px',
                            background: '#fef2f2', color: '#dc2626',
                            borderRadius: '20px', fontSize: '12px', fontWeight: '700',
                            textTransform: 'uppercase', marginBottom: '12px',
                        }}>YOLCULUĞUMUZ</span>
                        <h2 style={{ fontSize: '32px', fontWeight: '800', color: '#1a1a2e' }}>Tarihçemiz</h2>
                    </div>
                    <div style={{ maxWidth: '700px', margin: '0 auto', position: 'relative' }}>
                        <div style={{
                            position: 'absolute', left: '20px', top: 0, bottom: 0,
                            width: '2px', background: 'linear-gradient(to bottom, #dc2626, #fca5a5)',
                        }}></div>
                        {timeline.map((item, i) => (
                            <div key={i} style={{
                                display: 'flex', gap: '24px', marginBottom: '36px',
                                paddingLeft: '10px',
                            }}>
                                <div style={{
                                    width: '22px', height: '22px', borderRadius: '50%',
                                    background: '#dc2626', flexShrink: 0, zIndex: 1,
                                    border: '4px solid #fef2f2',
                                }}></div>
                                <div>
                                    <span style={{
                                        display: 'inline-block', padding: '4px 12px',
                                        background: '#fef2f2', color: '#dc2626',
                                        borderRadius: '6px', fontSize: '13px', fontWeight: '700',
                                        marginBottom: '8px',
                                    }}>{item.year}</span>
                                    <h4 style={{ fontSize: '18px', fontWeight: '700', color: '#1a1a2e', margin: '0 0 6px' }}>{item.title}</h4>
                                    <p style={{ fontSize: '14px', color: '#888', lineHeight: '1.6', margin: 0 }}>{item.desc}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* Team */}
            <div style={{ padding: '80px 0', background: '#f8f8fc' }}>
                <div className="container">
                    <div style={{ textAlign: 'center', marginBottom: '48px' }}>
                        <span style={{
                            display: 'inline-block', padding: '6px 18px',
                            background: '#fff', color: '#dc2626',
                            borderRadius: '20px', fontSize: '12px', fontWeight: '700',
                            textTransform: 'uppercase', marginBottom: '12px',
                        }}>EKİBİMİZ</span>
                        <h2 style={{ fontSize: '32px', fontWeight: '800', color: '#1a1a2e' }}>Uzman Kadromuz</h2>
                    </div>
                    <div className="row justify-content-center">
                        {team.map((member, i) => (
                            <div className="col-lg-3 col-md-6 col-6" key={i} style={{ marginBottom: '24px' }}>
                                <div style={{
                                    textAlign: 'center', background: '#fff',
                                    borderRadius: '16px', overflow: 'hidden',
                                    boxShadow: '0 2px 12px rgba(0,0,0,0.04)',
                                    transition: 'all 0.3s',
                                }}
                                    onMouseEnter={e => e.currentTarget.style.transform = 'translateY(-4px)'}
                                    onMouseLeave={e => e.currentTarget.style.transform = 'none'}
                                >
                                    <div style={{ height: '240px', overflow: 'hidden' }}>
                                        <img src={member.image} alt={member.name}
                                            width={300} height={240} loading="lazy" decoding="async"
                                            style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                                    </div>
                                    <div style={{ padding: '20px' }}>
                                        <h4 style={{ fontSize: '16px', fontWeight: '700', color: '#1a1a2e', margin: '0 0 4px' }}>{member.name}</h4>
                                        <p style={{ fontSize: '13px', color: '#dc2626', fontWeight: '600', margin: 0 }}>{member.role}</p>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* CTA */}
            <div style={{
                padding: '80px 0',
                background: 'linear-gradient(135deg, #1a1a2e 0%, #dc2626 100%)',
                textAlign: 'center', color: '#fff',
            }}>
                <div className="container">
                    <h2 style={{ fontSize: '32px', fontWeight: '800', marginBottom: '16px' }}>
                        Hayalinizdeki Perdelere Kavuşun
                    </h2>
                    <p style={{ fontSize: '16px', opacity: 0.85, marginBottom: '32px', maxWidth: '500px', margin: '0 auto 32px' }}>
                        Ücretsiz ölçüm ve tasarım danışmanlığı için hemen iletişime geçin
                    </p>
                    <div style={{ display: 'flex', gap: '12px', justifyContent: 'center', flexWrap: 'wrap' }}>
                        <Link href="/products">
                            <a style={{
                                padding: '14px 36px', background: '#fff',
                                color: '#dc2626', borderRadius: '30px',
                                fontWeight: '700', fontSize: '15px', textDecoration: 'none',
                                transition: 'all 0.3s',
                            }}>Ürünleri İncele</a>
                        </Link>
                        <a href="https://wa.me/905551234567" style={{
                            padding: '14px 36px', background: 'rgba(255,255,255,0.15)',
                            color: '#fff', border: '2px solid rgba(255,255,255,0.3)',
                            borderRadius: '30px', fontWeight: '700', fontSize: '15px',
                            textDecoration: 'none', transition: 'all 0.3s',
                            display: 'inline-flex', alignItems: 'center', gap: '8px',
                        }}>
                            <i className="fab fa-whatsapp"></i> WhatsApp
                        </a>
                    </div>
                </div>
            </div>
            </main>

            <FooterThree />
        </>
    );
};

export default About;