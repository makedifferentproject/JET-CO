export default {
  typeSearches: ['one_way', 'return', 'multiple_destinations'],

  searchParams: {
    aircraftCategory: null,
    typeAircraft: 'private_jet',
    directFlight: true,
    legs: [
      { dateLeg: null, airportStart: null, airportArrival: null, numPassengers: 1 },
      { dateLeg: null, airportStart: null, airportArrival: null, numPassengers: 1 }
    ],
    aircraftServices: [],
    aircraftYearOfReleaseLimit: null,
    isAmbulance: false,
    isCargo: false,
    hasCarbonNeutrality: true,
    /// TOUR & Airline
    dateSearch: null,
    radius: null,
    airportStart: null,
    airportArrival: null,
    airlineCategory: null,
    type: null,
    numPassengers: 1
  },

  currentTab: 'return',
  lastSearch: null,
  lastUrlSearch: null,

  errors: {
    one_way: false,
    return: false,
    multiple_destinations: false
  },

  aircraftServices: [],

  aircraftCategories: [],

  aircraftResults: [],

  note: null,

  currentStep: 2,

  companyHasPrivateJet: false,
  companyHasHelicopter: false

}
