const WhatsAppButton = () => {
    return (
        <a
            href="https://wa.me/905551234567"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="WhatsApp ile iletişime geçin"
            style={{
                position: 'fixed',
                bottom: '24px',
                right: '24px',
                width: '60px',
                height: '60px',
                borderRadius: '50%',
                background: '#25D366',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                boxShadow: '0 4px 20px rgba(37,211,102,0.4)',
                zIndex: 9990,
                transition: 'transform 0.3s, box-shadow 0.3s',
                textDecoration: 'none',
                animation: 'whatsappPulse 2s infinite',
            }}
            onMouseEnter={e => { e.currentTarget.style.transform = 'scale(1.1)'; e.currentTarget.style.boxShadow = '0 6px 25px rgba(37,211,102,0.5)'; }}
            onMouseLeave={e => { e.currentTarget.style.transform = 'scale(1)'; e.currentTarget.style.boxShadow = '0 4px 20px rgba(37,211,102,0.4)'; }}
        >
            <i className="fab fa-whatsapp" style={{ fontSize: '32px', color: '#fff' }}></i>
            <style jsx>{`
                @keyframes whatsappPulse {
                    0% { box-shadow: 0 4px 20px rgba(37,211,102,0.4); }
                    50% { box-shadow: 0 4px 20px rgba(37,211,102,0.6), 0 0 0 8px rgba(37,211,102,0.1); }
                    100% { box-shadow: 0 4px 20px rgba(37,211,102,0.4); }
                }
            `}</style>
        </a>
    );
};

export default WhatsAppButton;
