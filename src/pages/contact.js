import { useState } from 'react';
import HeadTitle from "../common/elements/head/HeadTitle";
import HeaderOne from "../common/elements/header/HeaderOne";
import FooterThree from "../common/elements/footer/FooterThree";

export async function getStaticProps() {
    return { props: {} };
}

const Contact = () => {
    const [formData, setFormData] = useState({
        name: '', email: '', phone: '', subject: '', message: ''
    });
    const [submitted, setSubmitted] = useState(false);

    const handleSubmit = (e) => {
        e.preventDefault();
        setSubmitted(true);
        setTimeout(() => setSubmitted(false), 3000);
        setFormData({ name: '', email: '', phone: '', subject: '', message: '' });
    };

    const contactInfo = [
        {
            icon: 'fas fa-map-marker-alt', color: '#e74c3c',
            title: 'Adres',
            lines: ['Merkez Mah. Perde Cad.', 'No: 1, Kat: 2', 'Bağcılar / İstanbul'],
        },
        {
            icon: 'fas fa-phone-alt', color: '#10b981',
            title: 'Telefon',
            lines: ['0555 123 45 67', '0212 555 67 89'],
        },
        {
            icon: 'fas fa-envelope', color: '#dc2626',
            title: 'E-Posta',
            lines: ['info@arzuperde.com', 'satis@arzuperde.com'],
        },
        {
            icon: 'fas fa-clock', color: '#f59e0b',
            title: 'Çalışma Saatleri',
            lines: ['Pazartesi - Cumartesi', '09:00 - 18:00'],
        },
    ];

    const inputStyle = {
        width: '100%', padding: '14px 18px',
        border: '2px solid #f0f0f0', borderRadius: '12px',
        fontSize: '14px', outline: 'none', background: '#fafafa',
        transition: 'border-color 0.3s, background 0.3s',
    };

    return (
        <>
            <HeadTitle 
                pageTitle="İletişim | Arzu Perde" 
                pageDescription="Arzu Perde iletişim bilgileri. Adres, telefon ve WhatsApp hattımız üzerinden bize ulaşın, ücretsiz ölçüm randevusu alın."
            />
            <HeaderOne />

            <main id="main-content">
            {/* Hero */}
            <div style={{
                position: 'relative', height: '350px', overflow: 'hidden',
            }}>
                <img src="https://images.unsplash.com/photo-1497366216548-37526070297c?w=1600&h=500&fit=crop"
                    alt="İletişim" width={1600} height={350} loading="eager" decoding="async"
                    style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                <div style={{
                    position: 'absolute', inset: 0,
                    background: 'linear-gradient(135deg, rgba(10,10,30,0.85) 0%, rgba(220,38,38,0.5) 100%)',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    flexDirection: 'column', color: '#fff', textAlign: 'center',
                }}>
                    <h1 style={{ fontSize: '42px', fontWeight: '800', marginBottom: '12px' }}>İletişim</h1>
                    <p style={{ fontSize: '17px', opacity: 0.85 }}>
                        Sorularınız için bize ulaşın, en kısa sürede dönüş yapalım
                    </p>
                </div>
            </div>

            {/* Contact Cards */}
            <div style={{ padding: '60px 0 0', background: '#fff' }}>
                <div className="container">
                    <div className="row" style={{ marginTop: '-80px', position: 'relative', zIndex: 2 }}>
                        {contactInfo.map((info, i) => (
                            <div className="col-lg-3 col-md-6" key={i} style={{ marginBottom: '24px' }}>
                                <div style={{
                                    background: '#fff', borderRadius: '16px',
                                    padding: '32px 24px', textAlign: 'center',
                                    boxShadow: '0 8px 30px rgba(0,0,0,0.08)',
                                    height: '100%', transition: 'all 0.3s',
                                    border: '1px solid #f0f0f0',
                                }}
                                    onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-4px)'; e.currentTarget.style.boxShadow = '0 12px 40px rgba(0,0,0,0.12)'; }}
                                    onMouseLeave={e => { e.currentTarget.style.transform = 'none'; e.currentTarget.style.boxShadow = '0 8px 30px rgba(0,0,0,0.08)'; }}
                                >
                                    <div style={{
                                        width: '56px', height: '56px', borderRadius: '50%',
                                        background: `${info.color}15`, display: 'flex',
                                        alignItems: 'center', justifyContent: 'center',
                                        margin: '0 auto 16px',
                                    }}>
                                        <i className={info.icon} style={{ fontSize: '20px', color: info.color }}></i>
                                    </div>
                                    <h4 style={{ fontSize: '16px', fontWeight: '700', color: '#1a1a2e', marginBottom: '8px' }}>{info.title}</h4>
                                    {info.lines.map((line, j) => (
                                        <p key={j} style={{ fontSize: '14px', color: '#888', margin: '2px 0', lineHeight: '1.6' }}>{line}</p>
                                    ))}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* Form + Map */}
            <div style={{ padding: '60px 0 80px', background: '#fff' }}>
                <div className="container">
                    <div className="row">
                        {/* Contact Form */}
                        <div className="col-lg-6" style={{ marginBottom: '30px' }}>
                            <div style={{
                                background: '#fff', borderRadius: '20px',
                                padding: '40px', boxShadow: '0 4px 20px rgba(0,0,0,0.06)',
                                border: '1px solid #f0f0f0',
                            }}>
                                <h3 style={{ fontSize: '24px', fontWeight: '800', color: '#1a1a2e', marginBottom: '8px' }}>
                                    Bize Yazın
                                </h3>
                                <p style={{ color: '#888', fontSize: '14px', marginBottom: '28px' }}>
                                    Formu doldurun, en kısa sürede size dönüş yapalım
                                </p>

                                {submitted && (
                                    <div style={{
                                        padding: '16px 20px', borderRadius: '12px',
                                        background: '#f0fdf4', color: '#16a34a',
                                        marginBottom: '20px', fontSize: '14px', fontWeight: '600',
                                        display: 'flex', alignItems: 'center', gap: '10px',
                                    }}>
                                        <i className="fas fa-check-circle"></i>
                                        Mesajınız başarıyla gönderildi!
                                    </div>
                                )}

                                <form onSubmit={handleSubmit}>
                                    <div className="row">
                                        <div className="col-md-6" style={{ marginBottom: '16px' }}>
                                            <label style={{ fontSize: '13px', fontWeight: '600', color: '#555', marginBottom: '6px', display: 'block' }}>Ad Soyad *</label>
                                            <input type="text" required style={inputStyle} placeholder="Adınız Soyadınız"
                                                value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})}
                                                onFocus={e => { e.target.style.borderColor = '#dc2626'; e.target.style.background = '#fff'; }}
                                                onBlur={e => { e.target.style.borderColor = '#f0f0f0'; e.target.style.background = '#fafafa'; }}
                                            />
                                        </div>
                                        <div className="col-md-6" style={{ marginBottom: '16px' }}>
                                            <label style={{ fontSize: '13px', fontWeight: '600', color: '#555', marginBottom: '6px', display: 'block' }}>Telefon *</label>
                                            <input type="tel" required style={inputStyle} placeholder="05XX XXX XX XX"
                                                value={formData.phone} onChange={e => setFormData({...formData, phone: e.target.value})}
                                                onFocus={e => { e.target.style.borderColor = '#dc2626'; e.target.style.background = '#fff'; }}
                                                onBlur={e => { e.target.style.borderColor = '#f0f0f0'; e.target.style.background = '#fafafa'; }}
                                            />
                                        </div>
                                    </div>
                                    <div style={{ marginBottom: '16px' }}>
                                        <label style={{ fontSize: '13px', fontWeight: '600', color: '#555', marginBottom: '6px', display: 'block' }}>E-posta</label>
                                        <input type="email" style={inputStyle} placeholder="ornek@email.com"
                                            value={formData.email} onChange={e => setFormData({...formData, email: e.target.value})}
                                            onFocus={e => { e.target.style.borderColor = '#dc2626'; e.target.style.background = '#fff'; }}
                                            onBlur={e => { e.target.style.borderColor = '#f0f0f0'; e.target.style.background = '#fafafa'; }}
                                        />
                                    </div>
                                    <div style={{ marginBottom: '16px' }}>
                                        <label style={{ fontSize: '13px', fontWeight: '600', color: '#555', marginBottom: '6px', display: 'block' }}>Konu</label>
                                        <select style={inputStyle} value={formData.subject}
                                            onChange={e => setFormData({...formData, subject: e.target.value})}
                                            onFocus={e => { e.target.style.borderColor = '#dc2626'; e.target.style.background = '#fff'; }}
                                            onBlur={e => { e.target.style.borderColor = '#f0f0f0'; e.target.style.background = '#fafafa'; }}
                                        >
                                            <option value="">Konu Seçiniz</option>
                                            <option value="bilgi">Genel Bilgi</option>
                                            <option value="fiyat">Fiyat Teklifi</option>
                                            <option value="olcum">Ücretsiz Ölçüm</option>
                                            <option value="sikayet">Şikayet / Öneri</option>
                                            <option value="iade">İade / Değişim</option>
                                        </select>
                                    </div>
                                    <div style={{ marginBottom: '20px' }}>
                                        <label style={{ fontSize: '13px', fontWeight: '600', color: '#555', marginBottom: '6px', display: 'block' }}>Mesajınız *</label>
                                        <textarea required rows="5" style={{ ...inputStyle, resize: 'vertical' }}
                                            placeholder="Mesajınızı yazın..."
                                            value={formData.message} onChange={e => setFormData({...formData, message: e.target.value})}
                                            onFocus={e => { e.target.style.borderColor = '#dc2626'; e.target.style.background = '#fff'; }}
                                            onBlur={e => { e.target.style.borderColor = '#f0f0f0'; e.target.style.background = '#fafafa'; }}
                                        />
                                    </div>
                                    <button type="submit" style={{
                                        width: '100%', padding: '16px',
                                        background: 'linear-gradient(135deg, #dc2626, #ef4444)',
                                        color: '#fff', border: 'none', borderRadius: '12px',
                                        fontSize: '16px', fontWeight: '700', cursor: 'pointer',
                                        boxShadow: '0 4px 15px rgba(220,38,38,0.3)',
                                        transition: 'all 0.3s',
                                        display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px',
                                    }}
                                        onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-2px)'; e.currentTarget.style.boxShadow = '0 8px 25px rgba(220,38,38,0.4)'; }}
                                        onMouseLeave={e => { e.currentTarget.style.transform = 'none'; e.currentTarget.style.boxShadow = '0 4px 15px rgba(220,38,38,0.3)'; }}
                                    >
                                        <i className="fas fa-paper-plane"></i>
                                        Mesaj Gönder
                                    </button>
                                </form>
                            </div>
                        </div>

                        {/* Map + Quick Contact */}
                        <div className="col-lg-6">
                            <div style={{
                                borderRadius: '20px', overflow: 'hidden',
                                boxShadow: '0 4px 20px rgba(0,0,0,0.06)',
                                marginBottom: '20px', height: '300px',
                                border: '1px solid #f0f0f0',
                            }}>
                                <iframe
                                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3010.27!2d28.85!3d41.04!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zNDHCsDAyJzI0LjAiTiAyOMKwNTEnMDAuMCJF!5e0!3m2!1str!2str!4v1620000000000!5m2!1str!2str"
                                    width="100%" height="100%" style={{ border: 0 }}
                                    allowFullScreen="" loading="lazy"
                                ></iframe>
                            </div>

                            {/* Quick Contact Buttons */}
                            <div className="row">
                                <div className="col-6" style={{ marginBottom: '16px' }}>
                                    <a href="tel:05551234567" style={{
                                        display: 'flex', alignItems: 'center', gap: '12px',
                                        padding: '20px', background: '#f0fdf4',
                                        borderRadius: '14px', textDecoration: 'none',
                                        transition: 'all 0.3s', border: '1px solid #dcfce7',
                                    }}
                                        onMouseEnter={e => e.currentTarget.style.transform = 'translateY(-2px)'}
                                        onMouseLeave={e => e.currentTarget.style.transform = 'none'}
                                    >
                                        <div style={{
                                            width: '44px', height: '44px', borderRadius: '12px',
                                            background: '#10b981', display: 'flex',
                                            alignItems: 'center', justifyContent: 'center',
                                        }}>
                                            <i className="fas fa-phone-alt" style={{ color: '#fff', fontSize: '18px' }}></i>
                                        </div>
                                        <div>
                                            <span style={{ fontSize: '12px', color: '#888', display: 'block' }}>Hemen Arayın</span>
                                            <span style={{ fontSize: '15px', fontWeight: '700', color: '#1a1a2e' }}>0555 123 45 67</span>
                                        </div>
                                    </a>
                                </div>
                                <div className="col-6" style={{ marginBottom: '16px' }}>
                                    <a href="https://wa.me/905551234567" target="_blank" rel="noopener noreferrer" style={{
                                        display: 'flex', alignItems: 'center', gap: '12px',
                                        padding: '20px', background: '#f0fdf9',
                                        borderRadius: '14px', textDecoration: 'none',
                                        transition: 'all 0.3s', border: '1px solid #d1fae5',
                                    }}
                                        onMouseEnter={e => e.currentTarget.style.transform = 'translateY(-2px)'}
                                        onMouseLeave={e => e.currentTarget.style.transform = 'none'}
                                    >
                                        <div style={{
                                            width: '44px', height: '44px', borderRadius: '12px',
                                            background: '#25D366', display: 'flex',
                                            alignItems: 'center', justifyContent: 'center',
                                        }}>
                                            <i className="fab fa-whatsapp" style={{ color: '#fff', fontSize: '22px' }}></i>
                                        </div>
                                        <div>
                                            <span style={{ fontSize: '12px', color: '#888', display: 'block' }}>WhatsApp</span>
                                            <span style={{ fontSize: '15px', fontWeight: '700', color: '#1a1a2e' }}>Yazın</span>
                                        </div>
                                    </a>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            </main>

            <FooterThree />
        </>
    );
};

export default Contact;
