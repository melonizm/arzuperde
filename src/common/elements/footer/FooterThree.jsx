import React from 'react';
import Link from "next/link";
import Image from "next/image";

const FooterThree = () => {
  return (
    <footer style={{ background: '#1a1a2e', color: '#fff' }}>
      {/* Newsletter */}
      <div style={{
        borderBottom: '1px solid rgba(255,255,255,0.08)',
        padding: '40px 0',
      }}>
        <div className="container">
          <div className="row align-items-center">
            <div className="col-lg-6 col-md-6" style={{ marginBottom: '16px' }}>
              <h4 style={{ fontSize: '20px', fontWeight: '700', margin: 0, color: '#fff' }}>
                <i className="fas fa-envelope" style={{ marginRight: '10px', color: '#dc2626' }}></i>
                Kampanyalardan Haberdar Olun
              </h4>
              <p style={{ fontSize: '13px', color: 'rgba(255,255,255,0.8)', margin: '4px 0 0' }}>
                E-bültenimize abone olun, fırsatları kaçırmayın
              </p>
            </div>
            <div className="col-lg-6 col-md-6">
              <div style={{ display: 'flex', gap: '8px' }}>
                <input type="email" placeholder="E-posta adresiniz" style={{
                  flex: 1, padding: '12px 20px', borderRadius: '10px',
                  border: '1px solid rgba(255,255,255,0.1)',
                  background: 'rgba(255,255,255,0.05)', color: '#fff',
                  fontSize: '14px', outline: 'none',
                }} />
                <button style={{
                  padding: '12px 28px', borderRadius: '10px',
                  background: '#dc2626', color: '#fff', border: 'none',
                  fontSize: '14px', fontWeight: '600', cursor: 'pointer',
                  transition: 'background 0.3s',
                }}>Abone Ol</button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Footer */}
      <div style={{ padding: '50px 0 30px' }}>
        <div className="container">
          <div className="row">
            {/* About */}
            <div className="col-lg-3 col-md-6" style={{ marginBottom: '30px' }}>
              <div style={{ marginBottom: '16px' }}>
                <img width={120} height={32} src="/images/logo/arzuperdelogo.png" alt="Arzu Perde" />
              </div>
              <p style={{
                fontSize: '13px', color: 'rgba(255,255,255,0.85)',
                lineHeight: '1.8', marginBottom: '16px',
              }}>
                Yılların tecrübesiyle en kaliteli perde çözümlerini sunuyoruz. 
                Geniş ürün yelpazemiz ve uzman ekibimizle yanınızdayız.
              </p>
              <div style={{ display: 'flex', gap: '10px' }}>
                {[
                  { icon: 'fab fa-facebook-f', url: '#', label: 'Facebook' },
                  { icon: 'fab fa-instagram', url: '#', label: 'Instagram' },
                  { icon: 'fab fa-whatsapp', url: 'https://wa.me/905551234567', label: 'WhatsApp' },
                ].map((social, i) => (
                  <a key={i} href={social.url} aria-label={social.label} style={{
                    width: '36px', height: '36px', borderRadius: '50%',
                    background: 'rgba(255,255,255,0.08)',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    color: 'rgba(255,255,255,0.85)', fontSize: '14px',
                    textDecoration: 'none', transition: 'all 0.3s',
                  }}
                    onMouseEnter={e => { e.currentTarget.style.background = '#dc2626'; e.currentTarget.style.color = '#fff'; }}
                    onMouseLeave={e => { e.currentTarget.style.background = 'rgba(255,255,255,0.08)'; e.currentTarget.style.color = 'rgba(255,255,255,0.85)'; }}
                  >
                    <i className={social.icon}></i>
                  </a>
                ))}
              </div>
            </div>

            {/* Categories */}
            <div className="col-lg-2 col-md-6 col-6" style={{ marginBottom: '30px' }}>
              <h5 style={{ fontSize: '15px', fontWeight: '700', marginBottom: '20px', color: '#fff' }}>
                Kategoriler
              </h5>
              {['Tül Perde', 'Fon Perde', 'Stor Perde', 'Jaluzi Perde', 'Rustik', 'Katlama Perde', 'Plise'].map((cat, i) => (
                <Link key={i} href="/products">
                  <a style={{
                    display: 'block', fontSize: '13px',
                    color: 'rgba(255,255,255,0.8)', textDecoration: 'none',
                    padding: '4px 0', transition: 'color 0.2s',
                  }}
                    onMouseEnter={e => e.currentTarget.style.color = '#dc2626'}
                    onMouseLeave={e => e.currentTarget.style.color = 'rgba(255,255,255,0.8)'}
                  >{cat}</a>
                </Link>
              ))}
            </div>

            {/* Info */}
            <div className="col-lg-3 col-md-6 col-6" style={{ marginBottom: '30px' }}>
              <h5 style={{ fontSize: '15px', fontWeight: '700', marginBottom: '20px', color: '#fff' }}>
                Önemli Bilgiler
              </h5>
              {[
                { label: 'Teslimat Koşulları', path: '/privacy-policy' },
                { label: 'İade Koşulları', path: '/privacy-policy' },
                { label: 'Gizlilik Sözleşmesi', path: '/privacy-policy' },
                { label: 'Sıkça Sorulan Sorular', path: '/faq' },
                { label: 'Hakkımızda', path: '/about' },
                { label: 'İletişim', path: '/contact' },
              ].map((link, i) => (
                <Link key={i} href={link.path}>
                  <a style={{
                    display: 'block', fontSize: '13px',
                    color: 'rgba(255,255,255,0.8)', textDecoration: 'none',
                    padding: '4px 0', transition: 'color 0.2s',
                  }}
                    onMouseEnter={e => e.currentTarget.style.color = '#dc2626'}
                    onMouseLeave={e => e.currentTarget.style.color = 'rgba(255,255,255,0.8)'}
                  >{link.label}</a>
                </Link>
              ))}
            </div>

            {/* Contact */}
            <div className="col-lg-4 col-md-6" style={{ marginBottom: '30px' }}>
              <h5 style={{ fontSize: '15px', fontWeight: '700', marginBottom: '20px', color: '#fff' }}>
                İletişim
              </h5>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
                <div style={{ display: 'flex', gap: '12px', alignItems: 'flex-start' }}>
                  <div style={{
                    width: '36px', height: '36px', borderRadius: '8px',
                    background: 'rgba(220,38,38,0.15)',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    flexShrink: 0,
                  }}>
                    <i className="fas fa-map-marker-alt" style={{ color: '#dc2626', fontSize: '14px' }}></i>
                  </div>
                  <div>
                    <span style={{ fontSize: '13px', color: 'rgba(255,255,255,0.75)', display: 'block' }}>Adres</span>
                    <span style={{ fontSize: '13px', color: 'rgba(255,255,255,0.7)' }}>
                      Merkez Mah. Perde Cad. No: 1, İstanbul
                    </span>
                  </div>
                </div>
                <div style={{ display: 'flex', gap: '12px', alignItems: 'flex-start' }}>
                  <div style={{
                    width: '36px', height: '36px', borderRadius: '8px',
                    background: 'rgba(220,38,38,0.15)',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    flexShrink: 0,
                  }}>
                    <i className="fas fa-phone-alt" style={{ color: '#dc2626', fontSize: '14px' }}></i>
                  </div>
                  <div>
                    <span style={{ fontSize: '13px', color: 'rgba(255,255,255,0.75)', display: 'block' }}>Telefon</span>
                    <a href="tel:05551234567" style={{ fontSize: '13px', color: 'rgba(255,255,255,0.7)', textDecoration: 'none' }}>
                      0555 123 45 67
                    </a>
                  </div>
                </div>
                <div style={{ display: 'flex', gap: '12px', alignItems: 'flex-start' }}>
                  <div style={{
                    width: '36px', height: '36px', borderRadius: '8px',
                    background: 'rgba(220,38,38,0.15)',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    flexShrink: 0,
                  }}>
                    <i className="fas fa-envelope" style={{ color: '#dc2626', fontSize: '14px' }}></i>
                  </div>
                  <div>
                    <span style={{ fontSize: '13px', color: 'rgba(255,255,255,0.75)', display: 'block' }}>E-posta</span>
                    <a href="mailto:info@arzuperde.com" style={{ fontSize: '13px', color: 'rgba(255,255,255,0.7)', textDecoration: 'none' }}>
                      info@arzuperde.com
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Copyright */}
      <div style={{
        borderTop: '1px solid rgba(255,255,255,0.06)',
        padding: '20px 0',
      }}>
        <div className="container">
          <div style={{
            display: 'flex', justifyContent: 'space-between',
            alignItems: 'center', flexWrap: 'wrap', gap: '8px',
          }}>
            <p style={{ margin: 0, fontSize: '12px', color: 'rgba(255,255,255,0.75)' }}>
              © {new Date().getFullYear()} Arzu Perde. Tüm hakları saklıdır.
            </p>
            <div style={{ display: 'flex', gap: '16px' }}>
              {['fas fa-cc-visa', 'fas fa-cc-mastercard', 'fas fa-money-bill-wave'].map((icon, i) => (
                <i key={i} className={icon} style={{ fontSize: '20px', color: 'rgba(255,255,255,0.3)' }}></i>
              ))}
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default FooterThree;
