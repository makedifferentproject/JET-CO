<template>
  <div class="row" v-if="company && airlines">
    <show-page-title
      class="col-12 offset-sm-1 title"
      :label="$t('title.airline', airlines.length)"
    />
    <div class="col-12 row q-mt-sm relative-position">

      <router-link
      class="col-6 col-md-4 col-lg-3 q-px-xs q-py-xs"
        v-for="airline in airlines" :key="airline['@id']"
        :to="{
          name: 'airline_show',
          params: {
            slug: slug(airline.airportStart.cityName+'-'+airline.airportArrival.cityName),
            id: airline.id
          }
        }"
      >
        <basic-card-item
          :label="(airline.airportStart?airline.airportStart.cityName:'')+'-'+(airline.airportArrival?airline.airportArrival.cityName:'')"
          :imageSrc="getPicture(airline)"
          class="cursor-pointer"
        />
      </router-link>

      <q-inner-loading :showing="loading">
        <q-spinner
          size="100px"
          color="black"
          class="z-max"
        />
      </q-inner-loading>

    </div>
  </div>

</template>

<script>
import ShowPageTitle from 'components/ShowPageTitle'
import BasicCardItem from 'components/BasicCardItem'
import company from '../store/company'

export default {
  name: 'CompanyShowAirlines',
  components: {
    ShowPageTitle,
    BasicCardItem
  },
  props: {
    airlines: {
      type: Array
    },
    company: {
      type: Object
    }
  },
  data () {
    return {
      current: 1,
      loading: false,
      confirm: false,
      currentAirline: null
    }
  },
  methods: {
    getPicture (airline) {
      if (airline.pictures.length > 0) {
        return this.$store.state.baseAssetUrl + 'xs/' + airline.pictures[0].imageName
      }
      return '/statics/private_jet.jpg'
    },
    displayText () {
      if (this.text != null) {
        let locale = this.$i18n.locale.slice(0, 2)
        if (this.text[locale]) {
          return this.text[locale].content
        }
      }
      return this.$t('notify.redirect')
    },
    slug (str) {
      return str.toLowerCase()
      .normalize('NFKD')
      .replace(/[a-z]{1}[\'’]/g,'')
      .replace(/[^a-z0-9\s-]/g, '')
      .split(' ').join('-')
    }
  },
  computed: {
  }
}
</script>

<style lang="stylus" scoped>@require '../css/app.styl';
.title
  @media screen and (max-width: $breakpoint-xs)
    text-align center
</style>
