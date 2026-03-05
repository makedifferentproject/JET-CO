export function StructuredData() {

    function getCompanyStructuredData (company) {
      if(!company) return "";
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
    }

    function getTourDescription(tour){
      if(tour.current){
        if(tour.current.translations.en.description){
          let desc = tour.current.translations.en.description.replaceAll(/<.*?>/g,"")
          return desc
        }
      }
      return ""
    }
    function getTourStructuredData (tour) {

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

    function getAircraftStructuredData(aircraft){
      if(!aircraft) return;

      let title = aircraft.model ? aircraft.registrationNumber + ' - ' + aircraft.model.modelFullName : aircraft.registrationNumber

      let data = {
        '@context': 'http://schema.org',
        '@type': 'Vehicle',
        name: title,
        brand: getCompanyStructuredData(aircraft.ownedBy),
        seatingCapacity: aircraft.seatsAvailable,
        productionDate: aircraft.yearOfRelease,
        vehicleEngine: aircraft.model.engineType,
        vehicleIdentificationNumber: aircraft.registrationNumber,
        vehicleSeatingCapacity: aircraft.seatsAvailable,
        model: aircraft.model.modelFullName
      }


      data.description = aircraft.translations.en.profile ? aircraft.translations.en.profile : title

      let image = aircraft.pictures.length > 0 ? aircraft.pictures[0].imageName : null

      if (image) {
        data.image = image
      }

      return data
    }

    return {getCompanyStructuredData, getTourStructuredData, getTourDescription, getAircraftStructuredData}

}
