import Link from 'next/link';
import { useStore } from '../../utils/StoreContext';

const ProductCard = ({ product }) => {
    const { addToCart, toggleFavorite, isFavorite } = useStore();
    const fav = isFavorite(product.id);

    return (
        <div style={{
            background: '#fff',
            borderRadius: '14px',
            overflow: 'hidden',
            boxShadow: '0 2px 12px rgba(0,0,0,0.06)',
            transition: 'transform 0.3s ease, box-shadow 0.3s ease',
            position: 'relative',
            height: '100%',
            display: 'flex',
            flexDirection: 'column',
        }}
            onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-6px)'; e.currentTarget.style.boxShadow = '0 12px 40px rgba(0,0,0,0.12)'; }}
            onMouseLeave={e => { e.currentTarget.style.transform = 'none'; e.currentTarget.style.boxShadow = '0 2px 12px rgba(0,0,0,0.06)'; }}
        >
            {/* Badges */}
            <div style={{ position: 'absolute', top: '12px', left: '12px', zIndex: 2, display: 'flex', flexDirection: 'column', gap: '6px' }}>
                {product.discount > 0 && (
                    <span style={{
                        background: 'linear-gradient(135deg, #e74c3c, #c0392b)',
                        color: '#fff', padding: '4px 12px',
                        borderRadius: '6px', fontSize: '12px', fontWeight: '700',
                    }}>%{product.discount}</span>
                )}
                {product.badge && (
                    <span style={{
                        background: product.badge === 'Yeni' ? '#10b981' : product.badge === 'Premium' ? 'linear-gradient(135deg, #f59e0b, #d97706)' : '#dc2626',
                        color: '#fff', padding: '4px 12px',
                        borderRadius: '6px', fontSize: '11px', fontWeight: '600',
                    }}>{product.badge}</span>
                )}
            </div>

            {/* Favorite Button */}
            <button
                onClick={(e) => { e.preventDefault(); e.stopPropagation(); toggleFavorite(product); }}
                aria-label={fav ? 'Favorilerden çıkar' : 'Favorilere ekle'}
                style={{
                    position: 'absolute', top: '12px', right: '12px', zIndex: 2,
                    width: '36px', height: '36px', borderRadius: '50%',
                    background: '#fff', border: 'none', cursor: 'pointer',
                    boxShadow: '0 2px 10px rgba(0,0,0,0.12)',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    transition: 'all 0.3s',
                    color: fav ? '#e74c3c' : '#ccc',
                    fontSize: '16px',
                }}
                onMouseEnter={e => e.currentTarget.style.transform = 'scale(1.2)'}
                onMouseLeave={e => e.currentTarget.style.transform = 'scale(1)'}
            >
                <i className={fav ? 'fas fa-heart' : 'far fa-heart'}></i>
            </button>

            {/* Image */}
            <Link href={`/product/${product.id}`}>
                <a style={{ display: 'block', overflow: 'hidden' }}>
                    <div style={{
                        position: 'relative', height: '240px',
                        overflow: 'hidden', background: '#f0f0f0',
                    }}>
                        <img
                            src={product.image}
                            alt={product.name}
                            width={400}
                            height={240}
                            loading="lazy"
                            decoding="async"
                            style={{
                                width: '100%', height: '100%',
                                objectFit: 'cover',
                                transition: 'transform 0.6s ease',
                            }}
                            onMouseEnter={e => e.currentTarget.style.transform = 'scale(1.08)'}
                            onMouseLeave={e => e.currentTarget.style.transform = 'scale(1)'}
                        />
                    </div>
                </a>
            </Link>

            {/* Info */}
            <div style={{ padding: '16px', flex: 1, display: 'flex', flexDirection: 'column' }}>
                <span style={{ fontSize: '11px', color: '#dc2626', textTransform: 'uppercase', letterSpacing: '0.8px', marginBottom: '6px', fontWeight: '600' }}>
                    {product.categoryLabel}
                </span>
                <Link href={`/product/${product.id}`}>
                    <a style={{
                        fontSize: '14px', fontWeight: '600', color: '#1a1a2e',
                        textDecoration: 'none', marginBottom: '8px',
                        display: '-webkit-box', WebkitLineClamp: 2,
                        WebkitBoxOrient: 'vertical', overflow: 'hidden',
                        lineHeight: '1.45', minHeight: '41px',
                        transition: 'color 0.2s',
                    }}
                        onMouseEnter={e => e.currentTarget.style.color = '#dc2626'}
                        onMouseLeave={e => e.currentTarget.style.color = '#1a1a2e'}
                    >
                        {product.name}
                    </a>
                </Link>

                {/* Rating */}
                {product.rating && (
                    <div style={{ display: 'flex', alignItems: 'center', gap: '4px', marginBottom: '10px' }}>
                        {[1,2,3,4,5].map(star => (
                            <i key={star} className={star <= Math.floor(product.rating) ? 'fas fa-star' : star - 0.5 <= product.rating ? 'fas fa-star-half-alt' : 'far fa-star'}
                                style={{ fontSize: '11px', color: '#f59e0b' }}></i>
                        ))}
                        <span style={{ fontSize: '11px', color: '#767676', marginLeft: '4px' }}>
                            ({product.reviewCount})
                        </span>
                    </div>
                )}

                <div style={{ marginTop: 'auto' }}>
                    {/* Price */}
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '14px' }}>
                        <span style={{ fontSize: '20px', fontWeight: '800', color: '#dc2626' }}>
                            {product.price.toFixed(2)} ₺
                        </span>
                        {product.oldPrice && (
                            <span style={{
                                fontSize: '13px', color: '#767676',
                                textDecoration: 'line-through',
                            }}>{product.oldPrice.toFixed(2)} ₺</span>
                        )}
                    </div>

                    {/* Add to Cart */}
                    <button
                        onClick={() => addToCart(product)}
                        style={{
                            width: '100%', padding: '11px',
                            background: 'linear-gradient(135deg, #dc2626, #ef4444)',
                            color: '#fff', border: 'none',
                            borderRadius: '10px', fontSize: '13px',
                            fontWeight: '700', cursor: 'pointer',
                            transition: 'all 0.3s',
                            display: 'flex', alignItems: 'center',
                            justifyContent: 'center', gap: '8px',
                        }}
                        onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-1px)'; e.currentTarget.style.boxShadow = '0 6px 18px rgba(220,38,38,0.35)'; }}
                        onMouseLeave={e => { e.currentTarget.style.transform = 'none'; e.currentTarget.style.boxShadow = 'none'; }}
                    >
                        <i className="fas fa-shopping-cart" style={{ fontSize: '12px' }}></i>
                        Sepete Ekle
                    </button>
                </div>
            </div>
        </div>
    );
};

export default ProductCard;
