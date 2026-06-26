import { useStore } from '../../utils/StoreContext';

const Notification = () => {
    const { notification } = useStore();

    if (!notification) return null;

    const bgColor = notification.type === 'success' 
        ? 'linear-gradient(135deg, #10b981, #059669)' 
        : 'linear-gradient(135deg, #6366f1, #4f46e5)';

    return (
        <div style={{
            position: 'fixed',
            bottom: '30px',
            left: '50%',
            transform: 'translateX(-50%)',
            background: bgColor,
            color: '#fff',
            padding: '14px 28px',
            borderRadius: '12px',
            fontSize: '14px',
            fontWeight: '600',
            zIndex: 10000,
            boxShadow: '0 8px 30px rgba(0,0,0,0.2)',
            animation: 'slideUp 0.3s ease-out',
            display: 'flex',
            alignItems: 'center',
            gap: '10px',
            whiteSpace: 'nowrap',
        }}>
            <i className={`fas ${notification.type === 'success' ? 'fa-check-circle' : 'fa-info-circle'}`}></i>
            {notification.message}
            <style jsx>{`
                @keyframes slideUp {
                    from { transform: translateX(-50%) translateY(20px); opacity: 0; }
                    to { transform: translateX(-50%) translateY(0); opacity: 1; }
                }
            `}</style>
        </div>
    );
};

export default Notification;
