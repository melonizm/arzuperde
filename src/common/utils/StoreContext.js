import React, { createContext, useContext, useState, useEffect } from 'react';

const StoreContext = createContext();

export const useStore = () => useContext(StoreContext);

export const StoreProvider = ({ children }) => {
    const [cart, setCart] = useState([]);
    const [cartOpen, setCartOpen] = useState(false);
    const [authOpen, setAuthOpen] = useState(false);
    const [searchOpen, setSearchOpen] = useState(false);
    const [favorites, setFavorites] = useState([]);
    const [user, setUser] = useState(null);
    const [notification, setNotification] = useState(null);

    // Load from localStorage
    useEffect(() => {
        if (typeof window !== 'undefined') {
            const savedCart = localStorage.getItem('arzuperde-cart');
            const savedFavorites = localStorage.getItem('arzuperde-favorites');
            const savedUser = localStorage.getItem('arzuperde-user');
            if (savedCart) setCart(JSON.parse(savedCart));
            if (savedFavorites) setFavorites(JSON.parse(savedFavorites));
            if (savedUser) setUser(JSON.parse(savedUser));
        }
    }, []);

    // Save to localStorage
    useEffect(() => {
        if (typeof window !== 'undefined') {
            localStorage.setItem('arzuperde-cart', JSON.stringify(cart));
        }
    }, [cart]);

    useEffect(() => {
        if (typeof window !== 'undefined') {
            localStorage.setItem('arzuperde-favorites', JSON.stringify(favorites));
        }
    }, [favorites]);

    const showNotification = (message, type = 'success') => {
        setNotification({ message, type });
        setTimeout(() => setNotification(null), 3000);
    };

    const addToCart = (product, quantity = 1, options = {}) => {
        setCart(prev => {
            const existingIndex = prev.findIndex(
                item => item.id === product.id && JSON.stringify(item.options) === JSON.stringify(options)
            );
            if (existingIndex >= 0) {
                const updated = [...prev];
                updated[existingIndex].quantity += quantity;
                return updated;
            }
            return [...prev, { ...product, quantity, options }];
        });
        showNotification(`${product.name} sepete eklendi!`);
    };

    const removeFromCart = (index) => {
        setCart(prev => prev.filter((_, i) => i !== index));
    };

    const updateCartQuantity = (index, quantity) => {
        if (quantity < 1) return;
        setCart(prev => {
            const updated = [...prev];
            updated[index].quantity = quantity;
            return updated;
        });
    };

    const clearCart = () => setCart([]);

    const cartTotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

    const toggleFavorite = (product) => {
        setFavorites(prev => {
            const exists = prev.find(f => f.id === product.id);
            if (exists) {
                showNotification(`${product.name} favorilerden çıkarıldı`, 'info');
                return prev.filter(f => f.id !== product.id);
            }
            showNotification(`${product.name} favorilere eklendi!`);
            return [...prev, product];
        });
    };

    const isFavorite = (productId) => favorites.some(f => f.id === productId);

    const login = (userData) => {
        setUser(userData);
        localStorage.setItem('arzuperde-user', JSON.stringify(userData));
        setAuthOpen(false);
        showNotification(`Hoşgeldiniz, ${userData.name}!`);
    };

    const logout = () => {
        setUser(null);
        localStorage.removeItem('arzuperde-user');
        showNotification('Çıkış yapıldı', 'info');
    };

    return (
        <StoreContext.Provider value={{
            cart, cartOpen, setCartOpen, addToCart, removeFromCart,
            updateCartQuantity, clearCart, cartTotal, cartCount,
            authOpen, setAuthOpen, user, login, logout,
            searchOpen, setSearchOpen,
            favorites, toggleFavorite, isFavorite,
            notification
        }}>
            {children}
        </StoreContext.Provider>
    );
};
