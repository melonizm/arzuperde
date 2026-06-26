import React, { useState } from 'react';
import { useStore } from '../../utils/StoreContext';

const AuthModal = () => {
    const { authOpen, setAuthOpen, login, user, logout } = useStore();
    const [isLogin, setIsLogin] = useState(true);
    const [formData, setFormData] = useState({ name: '', email: '', password: '', password2: '' });

    const handleSubmit = (e) => {
        e.preventDefault();
        if (isLogin) {
            login({ name: formData.email.split('@')[0], email: formData.email });
        } else {
            if (formData.password !== formData.password2) {
                alert('Şifreler eşleşmiyor!');
                return;
            }
            login({ name: formData.name, email: formData.email });
        }
        setFormData({ name: '', email: '', password: '', password2: '' });
    };

    const inputStyle = {
        width: '100%',
        padding: '12px 16px',
        border: '1px solid #e0e0e0',
        borderRadius: '8px',
        fontSize: '14px',
        outline: 'none',
        transition: 'border-color 0.3s',
        marginBottom: '14px',
        background: '#f9f9f9',
    };

    return (
        <>
            <div
                onClick={() => setAuthOpen(false)}
                style={{
                    position: 'fixed', top: 0, left: 0, width: '100%', height: '100%',
                    background: 'rgba(0,0,0,0.5)', zIndex: 9998,
                    opacity: authOpen ? 1 : 0,
                    visibility: authOpen ? 'visible' : 'hidden',
                    transition: 'all 0.3s ease',
                    backdropFilter: 'blur(4px)',
                }}
            />
            <div style={{
                position: 'fixed',
                top: '50%', left: '50%',
                transform: authOpen ? 'translate(-50%, -50%) scale(1)' : 'translate(-50%, -50%) scale(0.9)',
                width: '420px', maxWidth: '92vw',
                background: '#fff',
                borderRadius: '16px',
                zIndex: 9999,
                opacity: authOpen ? 1 : 0,
                visibility: authOpen ? 'visible' : 'hidden',
                transition: 'all 0.3s cubic-bezier(0.4,0,0.2,1)',
                boxShadow: '0 25px 60px rgba(0,0,0,0.2)',
                overflow: 'hidden',
            }}>
                {/* Header */}
                <div style={{
                    background: 'linear-gradient(135deg, #dc2626, #ef4444)',
                    padding: '24px 28px',
                    color: '#fff',
                    position: 'relative',
                }}>
                    <h3 style={{ margin: 0, fontSize: '20px', fontWeight: '700' }}>
                        {user ? 'Hesabım' : (isLogin ? 'Giriş Yap' : 'Kayıt Ol')}
                    </h3>
                    <p style={{ margin: '4px 0 0', fontSize: '13px', opacity: 0.85 }}>
                        {user ? `Merhaba, ${user.name}!` : 'Arzu Perde hesabınıza erişin'}
                    </p>
                    <button
                        onClick={() => setAuthOpen(false)}
                        style={{
                            position: 'absolute', top: '16px', right: '16px',
                            background: 'rgba(255,255,255,0.2)', border: 'none',
                            color: '#fff', width: '32px', height: '32px',
                            borderRadius: '50%', cursor: 'pointer', fontSize: '16px',
                            display: 'flex', alignItems: 'center', justifyContent: 'center',
                        }}
                    >
                        <i className="fal fa-times"></i>
                    </button>
                </div>

                <div style={{ padding: '24px 28px' }}>
                    {user ? (
                        <div>
                            <div style={{
                                textAlign: 'center', padding: '20px 0',
                            }}>
                                <div style={{
                                    width: '72px', height: '72px', borderRadius: '50%',
                                    background: 'linear-gradient(135deg, #dc2626, #ef4444)',
                                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                                    margin: '0 auto 16px', fontSize: '28px', color: '#fff', fontWeight: '700',
                                }}>
                                    {user.name.charAt(0).toUpperCase()}
                                </div>
                                <h4 style={{ margin: '0 0 4px', fontSize: '18px', fontWeight: '600' }}>{user.name}</h4>
                                <p style={{ color: '#888', fontSize: '14px', margin: 0 }}>{user.email}</p>
                            </div>
                            <div style={{ borderTop: '1px solid #f0f0f0', paddingTop: '16px', marginTop: '16px' }}>
                                {[
                                    { icon: 'fas fa-shopping-bag', label: 'Siparişlerim' },
                                    { icon: 'fas fa-heart', label: 'Favorilerim' },
                                    { icon: 'fas fa-map-marker-alt', label: 'Adreslerim' },
                                ].map((item, i) => (
                                    <button key={i} style={{
                                        display: 'flex', alignItems: 'center', gap: '12px',
                                        width: '100%', padding: '12px', border: 'none',
                                        background: 'none', cursor: 'pointer', borderRadius: '8px',
                                        transition: 'background 0.2s', fontSize: '14px', color: '#444',
                                    }}
                                        onMouseEnter={e => e.currentTarget.style.background = '#fef2f2'}
                                        onMouseLeave={e => e.currentTarget.style.background = 'none'}
                                    >
                                        <i className={item.icon} style={{ color: '#dc2626', width: '20px' }}></i>
                                        {item.label}
                                    </button>
                                ))}
                            </div>
                            <button onClick={logout} style={{
                                width: '100%', padding: '12px', marginTop: '16px',
                                background: '#fee2e2', color: '#dc2626', border: 'none',
                                borderRadius: '10px', fontSize: '14px', fontWeight: '600',
                                cursor: 'pointer', transition: 'all 0.2s',
                            }}>
                                <i className="fas fa-sign-out-alt" style={{ marginRight: '8px' }}></i>
                                Çıkış Yap
                            </button>
                        </div>
                    ) : (
                        <>
                            {/* Tabs */}
                            <div style={{
                                display: 'flex', marginBottom: '24px',
                                borderRadius: '10px', overflow: 'hidden',
                                border: '1px solid #e0e0e0',
                            }}>
                                <button onClick={() => setIsLogin(true)} style={{
                                    flex: 1, padding: '10px', border: 'none', cursor: 'pointer',
                                    fontSize: '14px', fontWeight: '600', transition: 'all 0.3s',
                                    background: isLogin ? '#dc2626' : '#fff',
                                    color: isLogin ? '#fff' : '#666',
                                }}>Giriş Yap</button>
                                <button onClick={() => setIsLogin(false)} style={{
                                    flex: 1, padding: '10px', border: 'none', cursor: 'pointer',
                                    fontSize: '14px', fontWeight: '600', transition: 'all 0.3s',
                                    background: !isLogin ? '#dc2626' : '#fff',
                                    color: !isLogin ? '#fff' : '#666',
                                }}>Kayıt Ol</button>
                            </div>

                            <form onSubmit={handleSubmit}>
                                {!isLogin && (
                                    <input
                                        type="text" placeholder="Ad Soyad" required
                                        style={inputStyle}
                                        value={formData.name}
                                        onChange={e => setFormData({ ...formData, name: e.target.value })}
                                        onFocus={e => e.target.style.borderColor = '#dc2626'}
                                        onBlur={e => e.target.style.borderColor = '#e0e0e0'}
                                    />
                                )}
                                <input
                                    type="email" placeholder="E-posta Adresi" required
                                    style={inputStyle}
                                    value={formData.email}
                                    onChange={e => setFormData({ ...formData, email: e.target.value })}
                                    onFocus={e => e.target.style.borderColor = '#dc2626'}
                                    onBlur={e => e.target.style.borderColor = '#e0e0e0'}
                                />
                                <input
                                    type="password" placeholder="Şifre" required
                                    style={inputStyle}
                                    value={formData.password}
                                    onChange={e => setFormData({ ...formData, password: e.target.value })}
                                    onFocus={e => e.target.style.borderColor = '#dc2626'}
                                    onBlur={e => e.target.style.borderColor = '#e0e0e0'}
                                />
                                {!isLogin && (
                                    <input
                                        type="password" placeholder="Şifre Tekrar" required
                                        style={inputStyle}
                                        value={formData.password2}
                                        onChange={e => setFormData({ ...formData, password2: e.target.value })}
                                        onFocus={e => e.target.style.borderColor = '#dc2626'}
                                        onBlur={e => e.target.style.borderColor = '#e0e0e0'}
                                    />
                                )}
                                <button type="submit" style={{
                                    width: '100%', padding: '14px',
                                    background: 'linear-gradient(135deg, #dc2626, #ef4444)',
                                    color: '#fff', border: 'none', borderRadius: '10px',
                                    fontSize: '15px', fontWeight: '700', cursor: 'pointer',
                                    transition: 'transform 0.2s, box-shadow 0.2s',
                                    boxShadow: '0 4px 15px rgba(220,38,38,0.3)',
                                }}>
                                    {isLogin ? 'Giriş Yap' : 'Kayıt Ol'}
                                </button>
                            </form>
                            {isLogin && (
                                <p style={{ textAlign: 'center', marginTop: '16px', fontSize: '13px' }}>
                                    <a href="#" style={{ color: '#dc2626', textDecoration: 'none' }}>
                                        Şifremi Unuttum
                                    </a>
                                </p>
                            )}
                        </>
                    )}
                </div>
            </div>
        </>
    );
};

export default AuthModal;
