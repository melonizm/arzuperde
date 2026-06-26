import { useEffect } from 'react';
import 'bootstrap/dist/css/bootstrap.css';
import '../styles/style.scss';
import { StoreProvider } from '../common/utils/StoreContext';
import CartSidebar from '../common/components/cart/CartSidebar';
import AuthModal from '../common/components/auth/AuthModal';
import SearchModal from '../common/components/search/SearchModal';
import Notification from '../common/components/ui/Notification';
import WhatsAppButton from '../common/components/ui/WhatsAppButton';

function MyApp({ Component, pageProps }) {
  // Fix slick slider accessibility issues
  useEffect(() => {
    const fixSlickAccessibility = () => {
      // Add aria-labels to slick arrow buttons
      document.querySelectorAll('.slick-prev').forEach(btn => {
        if (!btn.getAttribute('aria-label')) btn.setAttribute('aria-label', 'Önceki');
      });
      document.querySelectorAll('.slick-next').forEach(btn => {
        if (!btn.getAttribute('aria-label')) btn.setAttribute('aria-label', 'Sonraki');
      });
      // Fix aria-hidden focusable: remove tabindex from hidden slides
      document.querySelectorAll('.slick-slide[aria-hidden="true"] a, .slick-slide[aria-hidden="true"] button').forEach(el => {
        el.setAttribute('tabindex', '-1');
      });
      document.querySelectorAll('.slick-slide[aria-hidden="false"] a, .slick-slide[aria-hidden="false"] button').forEach(el => {
        el.removeAttribute('tabindex');
      });
    };
    // Run after initial render and on DOM changes
    const timer = setTimeout(fixSlickAccessibility, 500);
    const observer = new MutationObserver(fixSlickAccessibility);
    observer.observe(document.body, { childList: true, subtree: true, attributes: true, attributeFilter: ['aria-hidden'] });
    return () => { clearTimeout(timer); observer.disconnect(); };
  }, []);

  return (
    <StoreProvider>
      <Component {...pageProps} />
      <CartSidebar />
      <AuthModal />
      <SearchModal />
      <Notification />
      <WhatsAppButton />
    </StoreProvider>
  )
}

export default MyApp
