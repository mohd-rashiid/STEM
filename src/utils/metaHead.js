import React from 'react';
import PropTypes from 'prop-types';
import { Helmet } from 'react-helmet-async';

const commonMetaData = (title) => ({
  frontendUrl: 'https://stem-xpert.com',
  title: `${title || 'Home'}`,
  favIcon: '/assets/images/logs/favIcon.png',
  twitterSite: '@STEMXpert',
  description:
    'STEM, Emerging Technologies, Coding, Robotics, Artificial Intelligence, Internet of Things, 3D Printing, STEM pedagogy, Grade 1 to 12, Hands-on learning, Robotics Labs, AIoT Labs, Tinkering labs, Innovation Space',
  images: {
    url: '/assets/images/logs/favIcon.png',
    width: 1200,
    height: 630,
    alt: 'STEM-Xpert',
  },
  type: 'website',
  url: 'https://stem-xpert.com',
  card: 'summary_large_image',
});

const MetaHead = ({ title, description, keywords, openGraph, twitter, h1, h2 }) => {
  const defaultMeta = commonMetaData(title);
  const openGraphImage = openGraph?.image ? openGraph?.image : defaultMeta.images;

  return (
    <Helmet>
      {/* Primary Meta Tags */}
      <title>{`${title || 'Home'}` || defaultMeta.title}</title>
      <meta name="description" content={description || defaultMeta.description} />
      <meta name="keywords" content={keywords || ''} />
      <meta name="h1" content={h1 || ''} />
      <meta name="h2" content={h2 || ''} />
      <meta name="robots" content="index, follow" />
      <link rel="canonical" href={defaultMeta.frontendUrl} />

      {/* Open Graph Meta Tags */}
      {openGraph && (
        <>
          <meta property="og:title" content={openGraph.title || defaultMeta.title} />
          <meta
            property="og:description"
            content={openGraph.description || defaultMeta.description}
          />
          <meta property="og:url" content={defaultMeta.url} />
          <meta property="og:type" content={defaultMeta.type || 'website'} />

          <meta property="og:image" content={openGraphImage?.url} />
          <meta property="og:alt" content={openGraphImage?.alt} />
        </>
      )}

      {/* Twitter Meta Tags */}
      {twitter && (
        <>
          <meta name="twitter:card" content={defaultMeta.card} />
          <meta name="twitter:site" content={defaultMeta.twitterSite} />
          <meta name="twitter:title" content={twitter.title || defaultMeta.title} />
          <meta
            name="twitter:description"
            content={twitter.description || defaultMeta.description}
          />
          <meta name="twitter:image" content={twitter?.image?.url || defaultMeta.favIcon} />
        </>
      )}

      {/* Favicon */}
      <link rel="icon" href={defaultMeta.favIcon} type="image/png" />
    </Helmet>
  );
};

MetaHead.propTypes = {
  title: PropTypes.string,
  description: PropTypes.string,
  keywords: PropTypes.string,
  h1: PropTypes.string,
  h2: PropTypes.string,
  openGraph: PropTypes.shape({
    title: PropTypes.string,
    description: PropTypes.string,
    url: PropTypes.string,
    type: PropTypes.string,
    image: PropTypes.arrayOf(
      PropTypes.shape({
        url: PropTypes.string.isRequired,
        width: PropTypes.number,
        height: PropTypes.number,
        alt: PropTypes.string,
      })
    ),
  }),
  twitter: PropTypes.shape({
    card: PropTypes.string,
    site: PropTypes.string,
    title: PropTypes.string,
    description: PropTypes.string,
    image: PropTypes.string,
  }),
};

export default MetaHead;
