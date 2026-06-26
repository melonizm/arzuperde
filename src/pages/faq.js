import { useState } from 'react';
import HeadTitle from "../common/elements/head/HeadTitle";
import HeaderOne from "../common/elements/header/HeaderOne";
import FooterThree from "../common/elements/footer/FooterThree";
import Link from 'next/link';

export async function getStaticProps() {
    return { props: {} };
}

const FAQ = () => {
    const [activeIndex, setActiveIndex] = useState(null);

    const faqCategories = [
        {
            title: 'Sipariş ve Ödeme',
            icon: 'fas fa-shopping-cart',
            color: '#dc2626',
            questions: [
                {
                    q: 'Nasıl sipariş verebilirim?',
                    a: 'Beğendiğiniz ürünü seçtikten sonra ölçü ve renk tercihlerinizi belirleyip "Sepete Ekle" butonuna tıklayın. Sepetinize giderek ödeme adımlarını takip ederek siparişinizi tamamlayabilirsiniz.'
                },
                {
                    q: 'Hangi ödeme yöntemlerini kabul ediyorsunuz?',
                    a: 'Kredi kartı (Visa, MasterCard, Amex), banka havalesi/EFT ve kapıda ödeme seçeneklerimiz mevcuttur. Kredi kartlarında 12 aya varan taksit imkanı sunuyoruz.'
                },
                {
                    q: 'Taksit seçenekleriniz nelerdir?',
                    a: 'Tüm bankaların kredi kartları ile 3, 6, 9 ve 12 taksit seçenekleri sunuyoruz. Kampanya dönemlerinde vade farksız taksit imkanları da mevcut olabilmektedir.'
                },
                {
                    q: 'Fatura bilgilerimi nasıl değiştirebilirim?',
                    a: 'Siparişinizi tamamlamadan önce fatura bilgilerinizi düzenleyebilirsiniz. Sipariş sonrası değişiklik için müşteri hizmetlerimizle iletişime geçmeniz gerekmektedir.'
                },
            ]
        },
        {
            title: 'Kargo ve Teslimat',
            icon: 'fas fa-truck',
            color: '#10b981',
            questions: [
                {
                    q: 'Kargo ücreti ne kadar?',
                    a: '500 TL ve üzeri siparişlerde kargo ücretsizdir. 500 TL altı siparişlerde sabit 29.90 TL kargo ücreti uygulanmaktadır.'
                },
                {
                    q: 'Siparişim ne kadar sürede teslim edilir?',
                    a: 'Standart ürünler 3-5 iş günü, özel ölçü ürünleri 5-7 iş günü içinde kargoya teslim edilir. İstanbul içi teslimat genellikle 1-2 iş gününde gerçekleşir.'
                },
                {
                    q: 'Kargom nerede? Takip edebilir miyim?',
                    a: 'Siparişiniz kargoya verildikten sonra size SMS ve e-posta ile kargo takip numarası gönderilir. Bu numara ile kargo firmasının sitesinden siparişinizi takip edebilirsiniz.'
                },
                {
                    q: 'Montaj hizmeti veriyor musunuz?',
                    a: 'Evet! İstanbul içi ücretsiz montaj hizmeti veriyoruz. İstanbul dışı montaj için lütfen iletişime geçin. Ayrıca detaylı montaj videoları da web sitemizde mevcuttur.'
                },
            ]
        },
        {
            title: 'İade ve Değişim',
            icon: 'fas fa-undo',
            color: '#3b82f6',
            questions: [
                {
                    q: 'İade koşullarınız nelerdir?',
                    a: 'Ürün teslim tarihinden itibaren 14 gün içinde iade yapabilirsiniz. Ürünün kullanılmamış, yıkanmamış ve orijinal ambalajında olması gerekmektedir. Özel ölçü ürünlerde iade kabul edilmemektedir.'
                },
                {
                    q: 'İade işlemi ne kadar sürer?',
                    a: 'İade talebiniz onaylandıktan sonra iade kargonuzun bize ulaşmasını takiben 3-5 iş günü içinde ödemeniz iade edilir. Kredi kartı iadelerinde banka süreçlerine göre 1-2 ek iş günü sürebilir.'
                },
                {
                    q: 'Değişim yapabilir miyim?',
                    a: 'Evet, ürün değişimi yapabilirsiniz. Değişim talebinizi müşteri hizmetlerimize iletmeniz yeterlidir. Değişim süreci genellikle 5-7 iş günü içinde tamamlanır.'
                },
            ]
        },
        {
            title: 'Ürün Bilgileri',
            icon: 'fas fa-info-circle',
            color: '#f59e0b',
            questions: [
                {
                    q: 'Perde ölçülerini nasıl belirlemeliyim?',
                    a: 'En: Pencerenizin genişliğinin 1.5-2 katı kadar perde genişliği öneriyoruz. Boy: Tavandan yere kadar ölçüm yapın veya istediğiniz yüksekliği belirleyin. Ücretsiz ölçüm hizmetimizden de faydalanabilirsiniz.'
                },
                {
                    q: 'Renk farklılığı olabilir mi?',
                    a: 'Monitör ayarlarına bağlı olarak küçük renk farklılıkları görülebilir. Gerçeğe en yakın görselleri sunmaya özen gösteriyoruz. Numune gönderimi için iletişime geçebilirsiniz.'
                },
                {
                    q: 'Perdeleri nasıl yıkamalıyım?',
                    a: 'Tül perdeler: 30 derecede, hassas programda yıkayın. Fon perdeler: Kuru temizleme önerilir. Stor/zebra perdeler: Nemli bezle silin. Detaylı bakım bilgileri ürün etiketinde mevcuttur.'
                },
                {
                    q: 'Özel ölçü sipariş verebilir miyim?',
                    a: 'Evet! Tüm ürünlerimizi özel ölçülerde üretebiliriz. Standart ölçü dışında bir boyut istiyorsanız, WhatsApp veya telefon ile iletişime geçmeniz yeterlidir.'
                },
            ]
        },
    ];

    let globalIndex = 0;

    return (
        <>
            <HeadTitle 
                pageTitle="Sıkça Sorulan Sorular | Arzu Perde" 
                pageDescription="Perde siparişi, ölçü alma, montaj, yıkama ve iade süreçleriyle ilgili en çok merak edilen soruların cevapları."
            />
            <HeaderOne />

            <main id="main-content">
            {/* Hero */}
            <div style={{
                background: 'linear-gradient(135deg, #1a1a2e 0%, #dc2626 100%)',
                padding: '60px 0', textAlign: 'center', color: '#fff',
            }}>
                <div className="container">
                    <h1 style={{ fontSize: '36px', fontWeight: '800', marginBottom: '12px' }}>Sıkça Sorulan Sorular</h1>
                    <p style={{ fontSize: '16px', opacity: 0.85 }}>Merak ettiklerinizin yanıtları burada</p>
                </div>
            </div>

            <div style={{ padding: '60px 0', background: '#f8f8fc', minHeight: '60vh' }}>
                <div className="container">
                    <div style={{ maxWidth: '800px', margin: '0 auto' }}>
                        {faqCategories.map((cat, catIdx) => {
                            return (
                                <div key={catIdx} style={{ marginBottom: '40px' }}>
                                    <div style={{
                                        display: 'flex', alignItems: 'center', gap: '12px',
                                        marginBottom: '20px',
                                    }}>
                                        <div style={{
                                            width: '40px', height: '40px', borderRadius: '10px',
                                            background: `${cat.color}15`, display: 'flex',
                                            alignItems: 'center', justifyContent: 'center',
                                        }}>
                                            <i className={cat.icon} style={{ color: cat.color, fontSize: '16px' }}></i>
                                        </div>
                                        <h3 style={{ fontSize: '20px', fontWeight: '700', color: '#1a1a2e', margin: 0 }}>
                                            {cat.title}
                                        </h3>
                                    </div>
                                    {cat.questions.map((faq, faqIdx) => {
                                        const idx = globalIndex++;
                                        return (
                                            <div key={faqIdx} style={{
                                                background: '#fff', borderRadius: '12px',
                                                marginBottom: '10px',
                                                boxShadow: '0 1px 4px rgba(0,0,0,0.04)',
                                                overflow: 'hidden',
                                                border: activeIndex === idx ? `1px solid ${cat.color}30` : '1px solid #f0f0f0',
                                                transition: 'border-color 0.3s',
                                            }}>
                                                <button
                                                    onClick={() => setActiveIndex(activeIndex === idx ? null : idx)}
                                                    style={{
                                                        width: '100%', display: 'flex',
                                                        justifyContent: 'space-between', alignItems: 'center',
                                                        padding: '18px 24px', border: 'none',
                                                        background: 'none', cursor: 'pointer',
                                                        fontSize: '15px', fontWeight: '600',
                                                        color: activeIndex === idx ? cat.color : '#333',
                                                        textAlign: 'left',
                                                        transition: 'color 0.3s',
                                                    }}
                                                >
                                                    <span>{faq.q}</span>
                                                    <i className={`fas fa-${activeIndex === idx ? 'minus' : 'plus'}`}
                                                        style={{ fontSize: '12px', color: cat.color, flexShrink: 0, marginLeft: '12px' }}></i>
                                                </button>
                                                <div style={{
                                                    maxHeight: activeIndex === idx ? '300px' : '0',
                                                    overflow: 'hidden',
                                                    transition: 'max-height 0.3s ease',
                                                }}>
                                                    <p style={{
                                                        padding: '0 24px 18px',
                                                        fontSize: '14px', color: '#666',
                                                        lineHeight: '1.8', margin: 0,
                                                    }}>{faq.a}</p>
                                                </div>
                                            </div>
                                        );
                                    })}
                                </div>
                            );
                        })}

                        {/* Contact CTA */}
                        <div style={{
                            textAlign: 'center', padding: '40px',
                            background: '#fff', borderRadius: '16px',
                            boxShadow: '0 2px 12px rgba(0,0,0,0.04)',
                        }}>
                            <i className="fas fa-question-circle" style={{ fontSize: '48px', color: '#ddd', marginBottom: '16px' }}></i>
                            <h4 style={{ fontSize: '20px', fontWeight: '700', color: '#1a1a2e', marginBottom: '8px' }}>
                                Sorunuzun yanıtını bulamadınız mı?
                            </h4>
                            <p style={{ fontSize: '14px', color: '#888', marginBottom: '20px' }}>
                                Bize doğrudan ulaşabilirsiniz
                            </p>
                            <div style={{ display: 'flex', gap: '12px', justifyContent: 'center', flexWrap: 'wrap' }}>
                                <Link href="/contact">
                                    <a style={{
                                        padding: '12px 28px', background: '#dc2626',
                                        color: '#fff', borderRadius: '10px',
                                        fontWeight: '700', fontSize: '14px', textDecoration: 'none',
                                    }}>İletişime Geçin</a>
                                </Link>
                                <a href="https://wa.me/905551234567" style={{
                                    padding: '12px 28px', background: '#25D366',
                                    color: '#fff', borderRadius: '10px',
                                    fontWeight: '700', fontSize: '14px', textDecoration: 'none',
                                    display: 'inline-flex', alignItems: 'center', gap: '6px',
                                }}>
                                    <i className="fab fa-whatsapp"></i> WhatsApp
                                </a>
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

export default FAQ;
