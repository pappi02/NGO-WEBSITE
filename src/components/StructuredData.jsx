import React from 'react';
import { Helmet } from 'react-helmet-async';

const StructuredData = ({ data }) => {
  return (
    <Helmet>
      <script type="application/ld+json">
        {JSON.stringify(data)}
      </script>
    </Helmet>
  );
};

export const generateOrganizationSchema = (organization) => ({
  "@context": "https://schema.org",
  "@type": "Organization",
  name: organization.name,
  url: organization.url,
  logo: organization.logo,
  description: organization.description,
  address: {
    "@type": "PostalAddress",
    streetAddress: organization.address.street,
    addressLocality: organization.address.city,
    addressRegion: organization.address.state,
    postalCode: organization.address.zipCode,
    addressCountry: organization.address.country
  },
  contactPoint: {
    "@type": "ContactPoint",
    telephone: organization.contact.phone,
    contactType: "customer service",
    email: organization.contact.email
  },
  sameAs: organization.socialLinks
});

export const generateBreadcrumbSchema = (items) => ({
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: items.map((item, index) => ({
    "@type": "ListItem",
    position: index + 1,
    name: item.name,
    item: item.url
  }))
});

export default StructuredData;
