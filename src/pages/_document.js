import { Html, Head, Main, NextScript } from 'next/document'

const Document = () => {
  return (
    <Html lang="tr">
      <Head>
        <link rel="icon" href="/favicon.png" />
        
        {/* Font Awesome - Custom build (~5KB, reduced from 520KB) */}
        <link
          rel="preload"
          href="/css/font-awesome-custom.css"
          as="style"
        />
        <link
          rel="stylesheet"
          href="/css/font-awesome-custom.css"
        />

        {/* LCP Preload - Hero slider first image */}
        <link
          rel="preload"
          href="/images/perdeler/beyaz-keten-tul-perde.webp"
          as="image"
          fetchPriority="high"
        />

        {/* Google Fonts - Preconnect + Preload */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          rel="preload"
          href="https://fonts.googleapis.com/css2?family=Red+Hat+Display:ital,wght@0,400;0,500;0,700;0,900;1,400;1,500&display=swap"
          as="style"
        />
        <link href="https://fonts.googleapis.com/css2?family=Red+Hat+Display:ital,wght@0,400;0,500;0,700;0,900;1,400;1,500&display=swap" rel="stylesheet" />
        
        {/* Global SEO */}
        <meta name="theme-color" content="#dc2626" />
        <meta name="msapplication-TileColor" content="#dc2626" />
        <meta name="format-detection" content="telephone=yes" />
        
        {/* Schema.org / JSON-LD */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Store",
              "name": "Arzu Perde",
              "url": "https://www.arzuperde.com.tr",
              "logo": "https://www.arzuperde.com.tr/images/logo/arzuperdelogo.png",
              "description": "Arzu Perde - Online perde mağazası. Tül perde, fon perde, stor perde, zebra perde, jaluzi ve perde aksesuarları.",
              "address": {
                "@type": "PostalAddress",
                "addressLocality": "İstanbul",
                "addressCountry": "TR"
              },
              "telephone": "+905551234567",
              "priceRange": "₺₺",
              "openingHours": "Mo-Sa 09:00-19:00",
              "sameAs": [
                "https://www.instagram.com/arzuperde",
                "https://wa.me/905551234567"
              ]
            })
          }}
        />
      </Head>
      <body>
        <Main />
        <NextScript />
      </body>
    </Html>
  )
}

export default Document;