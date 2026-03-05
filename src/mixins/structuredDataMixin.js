export default {
  methods: {
    getCompanyStructuredData (company) {
      let data = {
        '@context': 'http://schema.org',
        '@type': 'Airline',
        email: company.email,
        contactPoint: [{
          '@type': 'ContactPoint',
          telephone: company.phoneNumber,
          contactType: 'customer support'
        }],
        address: [{
          '@type': 'PostalAddress',
          postalCode: company.zipCode,
          addressLocality: company.city
        }]
      }

      if (company.websiteUrl) {
        data.url = company.websiteUrl
      }

      if (company.logo.imageName) {
        data.logo = process.env.IMG_URL + company.logo.imageName
      }

      if (company.address) {
        data.address[0].streetAddress = company.address
      }

      if (company.country) {
        data.address[0].addressCountry = company.country.code
      }

      return data
    },
    getTourStructuredData (tour) {
      let data = {
        '@context': 'https://schema.org/',
        '@type': 'Product',
        'name': tour.title,
        'offers': {
          '@type': 'AggregateOffer',
          'lowPrice': tour.fare,
          'priceCurrency': 'EUR'
        }
      }

      return data
    }
  }
}
