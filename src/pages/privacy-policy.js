import HeadTitle from "../common/elements/head/HeadTitle";
import HeaderOne from "../common/elements/header/HeaderOne";
import FooterThree from "../common/elements/footer/FooterThree";
import Link from "next/link";

export async function getStaticProps() {
    return { props: {} };
}

const PrivacyPolicy = () => {
    const sections = [
        {
            title: "1. Genel Bilgiler",
            content: "Arzu Perde olarak, müşterilerimizin gizliliğine önem veriyoruz. Bu gizlilik politikası, web sitemizi ziyaret ettiğinizde veya hizmetlerimizi kullandığınızda kişisel verilerinizin nasıl toplandığını, kullanıldığını ve korunduğunu açıklamaktadır. Web sitemizi kullanarak bu politikayı kabul etmiş sayılırsınız."
        },
        {
            title: "2. Toplanan Veriler",
            content: "Hizmetlerimizi sunabilmek için aşağıdaki kişisel verileri toplayabiliriz:\n\n• Ad ve soyad\n• E-posta adresi\n• Telefon numarası\n• Teslimat ve fatura adresi\n• Ödeme bilgileri (kredi kartı bilgileri güvenli ödeme altyapısı üzerinden işlenir)\n• Sipariş geçmişi\n• IP adresi ve tarayıcı bilgileri\n• Çerez (cookie) verileri"
        },
        {
            title: "3. Verilerin Kullanım Amacı",
            content: "Toplanan kişisel veriler aşağıdaki amaçlarla kullanılmaktadır:\n\n• Siparişlerinizi işlemek ve teslimatı gerçekleştirmek\n• Müşteri hizmetleri desteği sağlamak\n• Hesap güvenliğini sağlamak\n• Kampanya ve promosyon bilgilendirmeleri yapmak (onayınız dahilinde)\n• Web sitesi deneyimini iyileştirmek\n• Yasal yükümlülükleri yerine getirmek"
        },
        {
            title: "4. Veri Güvenliği",
            content: "Kişisel verileriniz, 256 bit SSL şifreleme teknolojisi ile korunmaktadır. Ödeme işlemleri, PCI DSS standartlarına uygun güvenli ödeme altyapısı üzerinden gerçekleştirilir. Verilerinize yetkisiz erişimi önlemek için teknik ve idari tedbirler almaktayız."
        },
        {
            title: "5. Çerez Politikası",
            content: "Web sitemiz, kullanıcı deneyimini iyileştirmek amacıyla çerezler kullanmaktadır. Çerezler, tercihlerinizi hatırlamak, site performansını analiz etmek ve size özelleştirilmiş içerik sunmak için kullanılır. Tarayıcı ayarlarınızdan çerezleri devre dışı bırakabilirsiniz, ancak bu durumda bazı site özellikleri düzgün çalışmayabilir."
        },
        {
            title: "6. Üçüncü Taraflarla Paylaşım",
            content: "Kişisel verileriniz, yasal zorunluluklar dışında üçüncü taraflarla paylaşılmaz. Kargo firmaları ve ödeme hizmet sağlayıcıları gibi iş ortaklarımızla yalnızca hizmet sunumu için gerekli olan minimum veri paylaşılır."
        },
        {
            title: "7. KVKK Kapsamındaki Haklarınız",
            content: "6698 sayılı Kişisel Verilerin Korunması Kanunu kapsamında aşağıdaki haklara sahipsiniz:\n\n• Kişisel verilerinizin işlenip işlenmediğini öğrenme\n• İşlenmiş ise bilgi talep etme\n• Verilerin düzeltilmesini isteme\n• Verilerin silinmesini talep etme\n• İşlenen verilerin aktarıldığı üçüncü kişileri öğrenme\n\nBu haklarınızı kullanmak için info@arzuperde.com adresine yazabilirsiniz."
        },
        {
            title: "8. İletişim",
            content: "Gizlilik politikamızla ilgili sorularınız için:\n\nArzu Perde\nMerkez Mah. Perde Cad. No: 1, Bağcılar / İstanbul\nTelefon: 0555 123 45 67\nE-posta: info@arzuperde.com"
        },
    ];

    return (
        <>
            <HeadTitle pageTitle="Gizlilik Politikası - Arzu Perde" />
            <HeaderOne />

            <main id="main-content">
            <div style={{
                background: 'linear-gradient(135deg, #1a1a2e 0%, #dc2626 100%)',
                padding: '60px 0', textAlign: 'center', color: '#fff',
            }}>
                <div className="container">
                    <h1 style={{ fontSize: '36px', fontWeight: '800', marginBottom: '12px' }}>Gizlilik Politikası</h1>
                    <p style={{ fontSize: '16px', opacity: 0.85 }}>
                        Son güncelleme: Mart 2024
                    </p>
                </div>
            </div>

            <div style={{ padding: '60px 0', background: '#f8f8fc' }}>
                <div className="container">
                    <div style={{ maxWidth: '800px', margin: '0 auto' }}>
                        {sections.map((section, i) => (
                            <div key={i} style={{
                                background: '#fff', borderRadius: '14px',
                                padding: '28px 32px', marginBottom: '16px',
                                boxShadow: '0 1px 4px rgba(0,0,0,0.04)',
                                border: '1px solid #f0f0f0',
                            }}>
                                <h3 style={{ fontSize: '18px', fontWeight: '700', color: '#1a1a2e', marginBottom: '12px' }}>
                                    {section.title}
                                </h3>
                                <p style={{
                                    fontSize: '14px', color: '#666', lineHeight: '1.9', margin: 0,
                                    whiteSpace: 'pre-line',
                                }}>{section.content}</p>
                            </div>
                        ))}

                        <div style={{ textAlign: 'center', marginTop: '32px' }}>
                            <Link href="/contact">
                                <a style={{
                                    display: 'inline-flex', alignItems: 'center', gap: '8px',
                                    padding: '14px 32px', background: '#dc2626',
                                    color: '#fff', borderRadius: '10px',
                                    fontWeight: '700', fontSize: '15px', textDecoration: 'none',
                                }}>
                                    <i className="fas fa-envelope"></i>
                                    Sorularınız için İletişime Geçin
                                </a>
                            </Link>
                        </div>
                    </div>
                </div>
            </div>
            </main>

            <FooterThree />
        </>
    );
};

export default PrivacyPolicy;
