export default {
  all: [],
  view: {}, // hydra-view
  totalItems: null,

  order: null,
  errors: false,

  filters: {
    // city: null,
    state: { '@id': '/api/countries/236', '@type': 'Country', 'id': 236, 'code': 'US', 'translations': { 'fr': { 'name': 'États-Unis' }, 'en': { 'name': 'United States' }, 'de': { 'name': 'Vereinigte Staaten' } }, 'name': 'United States' },
    withPrivateJet: false,
    withHelicopter: false,
    category: null
  },
  current:null,
  hashFilter: null,
  markers: []
}
