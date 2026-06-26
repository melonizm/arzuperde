import Head from "next/head";

const HeadTitle = ({ pageTitle, pageDescription }) => {
    const siteName = "Arzu Perde";
    const defaultDescription = "Arzu Perde - Tül perde, fon perde, stor perde, zebra perde, jaluzi, plise perde ve perde aksesuarları. En uygun fiyatlarla online perde alışverişi. Ücretsiz ölçüm ve montaj hizmeti.";
    const keywords = "perde, arzu perde, arzuperde, tül perde, fon perde, stor perde, zebra perde, jaluzi perde, plise perde, katlama perde, rustik perde, blackout perde, karartma perde, perde modelleri, perde fiyatları, online perde, perde satın al, perde sipariş, ucuz perde, kaliteli perde, perde mağazası, perde çeşitleri, salon perdesi, yatak odası perdesi, mutfak perdesi, cam balkon perdesi, perde aksesuarları, perde kornizi, perde kol bağı, ücretsiz montaj, ücretsiz ölçüm, istanbul perde";
    const title = pageTitle ? `${pageTitle} | ${siteName}` : `${siteName} | Online Perde Mağazası - Tül, Fon, Stor, Zebra Perde`;
    const desc = pageDescription || defaultDescription;

    return (
        <Head>
            <meta charSet="utf-8" />
            <meta httpEquiv="x-ua-compatible" content="ie=edge" />
            <title>{title}</title>
            <meta name="robots" content="index, follow" />
            <meta name="description" content={desc} />
            <meta name="keywords" content={keywords} />
            <meta name="viewport" content="width=device-width, initial-scale=1, shrink-to-fit=no" />
            <meta name="author" content="Arzu Perde" />
            <meta name="language" content="tr" />
            <meta name="revisit-after" content="7 days" />
            <meta name="geo.region" content="TR" />
            <meta name="geo.placename" content="İstanbul" />

            {/* Open Graph / Facebook */}
            <meta property="og:type" content="website" />
            <meta property="og:site_name" content={siteName} />
            <meta property="og:title" content={title} />
            <meta property="og:description" content={desc} />
            <meta property="og:locale" content="tr_TR" />
            <meta property="og:url" content="https://www.arzuperde.com.tr" />
            <meta property="og:image" content="https://www.arzuperde.com.tr/images/logo/arzuperdelogo.png" />

            {/* Twitter */}
            <meta name="twitter:card" content="summary_large_image" />
            <meta name="twitter:title" content={title} />
            <meta name="twitter:description" content={desc} />
            <meta name="twitter:image" content="https://www.arzuperde.com.tr/images/logo/arzuperdelogo.png" />

            {/* Canonical */}
            <link rel="canonical" href="https://www.arzuperde.com.tr" />
            <link rel="icon" type="image/webp" href="/images/favicon.webp" />
        </Head>
    );
}

export default HeadTitle;