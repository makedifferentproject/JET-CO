<template>
  <div class="flex items-center q-gutter-x-sm no-wrap">
    <div>
      <q-icon
        :name="'img:' + flag"
        size="1.1rem"
      />
    </div>
    <div>
      <div>{{ airport.name }}</div>
      <div class="q-item__label q-item__label--caption text-caption">{{ caption }}</div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'LiveQuoteAirportItem',
  props: {
    airport: {
      type: Object,
      required: true
    }
  },
  computed: {
    caption () {
      let nameCountry = null
      if (this.airport.country) {
        nameCountry = this.$transFromApi(this.airport.country, 'name')
      }
      return this.airport.cityName && nameCountry ? this.airport.cityName + ', ' + nameCountry : (this.airport.cityName || nameCountry)
    },
    flag () {
      return process.env.API_URL + '/static/flags/1x1/' + this.airport.country.code.toLowerCase() + '.svg'
    }
  }
}
</script>
