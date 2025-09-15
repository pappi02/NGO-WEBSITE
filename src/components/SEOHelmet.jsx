import React from 'react';
import { Helmet } from 'react-helmet-async';

const SEOHelmet = ({
  title = 'Mary Nyangweso Foundation - Empowering Vulnerable Children and Women in Kenya',
  description = 'Promoting access to quality education, healthcare, welfare, poverty relief and human rights across Kenya. Join us in empowering vulnerable children and women.',
  keywords = 'Mary Nyangweso Foundation, NGO Kenya, education, healthcare, women empowerment, child welfare, poverty relief, human rights',
  image = '/og-image.jpg',
  url = window.location.href,
  type = 'website',
  author = 'Mary Nyangweso Foundation',
  publishedTime,
  modifiedTime
}) => {
  const siteName = 'Mary Nyangweso Foundation';
  const fullTitle = title.includes(siteName) ? title : `${title} | ${siteName}`;

  return (
    <Helmet>
      <title>{fullTitle}</title>
      <meta name="description" content={description} />
      <meta name="keywords" content={keywords} />
      <meta name="author" content={author} />
      
      {/* Open Graph */}
      <meta property="og:type" content={type} />
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={description} />
      <meta property="og:image" content={image} />
      <meta property="og:url" content={url} />
      <meta property="og:site_name" content={siteName} />
      
      {/* Twitter Card */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={fullTitle} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={image} />
      
      {/* Article specific */}
      {publishedTime && <meta property="article:published_time" content={publishedTime} />}
      {modifiedTime && <meta property="article:modified_time" content={modifiedTime} />}
      
      {/* Canonical URL */}
      <link rel="canonical" href={url} />
      
      {/* Language */}
      <html lang="en" />
      
      {/* Accessibility */}
      <meta name="viewport" content="width=device-width, initial-scale=1" />
      <meta name="theme-color" content="#2563eb" />
    </Helmet>
  );
};

export default SEOHelmet;
