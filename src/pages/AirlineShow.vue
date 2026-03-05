<template>
  <q-page v-if="airline && company">
    <!-- <show-page-title
        class="col-12 col-md-10 col-lg-8 q-pb-lg"
        :label="$t('label.air_operators')"
        :class-t="'font-weight: 600; font-size: 28px; line-height: 16px;'"
      /> -->
    <div
      class="bg-white wrapper shadow"
    >

      <airline-show-head :company="company" :airline="airline"></airline-show-head>

      <div class="q-px-md q-py-lg row items-center text-right airlineinfo">
        <div class="col-grow text-left">
          <h2 class="airline-label">{{ $t("title.airline") }}</h2>
          <h1>{{ airline.airportStart.cityName }} - {{ airline.airportArrival.cityName }}</h1>
          <div class="text-left">{{ category }}</div>
        </div>

        <div class="col-xs-12 col-md-auto q-mr-lg">
          <base-leg-price
            :price="airline.fare"
            :priceGroup="airline.fareGroupCompany"
            :isEstimatedPrice="false"
            :category="category"
            :maxSeat="airline.maxPassengers"
            class=""
          ></base-leg-price>
        </div>
        <div class="col-xs-12 col-md-auto">
          <flight-search-result-booking-btn
            :airlineLink="airline.airlineLink"
            :ownerWebsite="airline.ownedBy.websiteUrl"
            :text="airline.redirection"
            class="col-grow"
          ></flight-search-result-booking-btn>
        </div>
      </div>

      <q-separator/>

      <div class="row q-px-lg q-py-lg">
        <div class="col-xs-12 col-md-6 q-pr-lg">
          <p>
            <q-icon name="flight_takeoff" size="sm"/>
            <span class="q-pl-sm text-h6 underlined">{{ $t('label.dateDeparture') }}</span>
          </p>
          <small>{{ airline.airportStart.iataCode }} - {{ airline.airportStart.icaoCode }}</small>
          <p class="text-subtitle1 q-my-xs">{{ airline.airportStart.name }}</p>
          <p>{{ airline.airportStart.cityName }}, {{ airline.airportStart.country.code }}</p>
        </div>

        <div class="col-xs-12 col-md-6">
          <p>
            <q-icon name="flight_land" size="sm"/>
            <span class="q-pl-sm text-h6 underlined">{{ $t('label.dateArrival') }}</span>
          </p>
          <small>{{ airline.airportArrival.iataCode }} - {{ airline.airportArrival.icaoCode }}</small>
          <p class="text-subtitle1 q-my-xs">{{ airline.airportArrival.name }}</p>
          <p>{{ airline.airportArrival.cityName }}, {{ airline.airportArrival.country.code }}</p>
        </div>
      </div>
      <q-separator/>

      <div class="row q-col-gutter-md q-ml-none q-px-md q-py-md">

        <div v-if="hasDescriptionTexts === true" class="col-12 col-sm-6">
          <div v-if="description" class="q-py-sm">
            <b>{{ $t('label.description') }}</b>
            <div v-html="description"></div>
          </div>

          <div v-if="information" class="q-py-sm">
            <b class="text-capitalize">{{ $t('label.informations') }}</b>
            <div v-html="information"></div>
          </div>

          <div v-if="restriction" class="q-py-sm">
            <b>{{ $t('label.restriction') }}</b>
            <div v-html="restriction"></div>
          </div>
        </div>

        <div class="col-12 col-sm-6">
          <div
            v-for="(i, idx) in details"
            :key="idx"
            class="row items-center q-my-sm non-selectable"
          >
            <div class="text-uppercase">
              <p class="q-mb-none">
                {{ i.label }}
                <span class="text-caption" v-if="i.caption">({{ i.caption }})</span>
              </p>
            </div>
            <div class="col jc-dashed q-mx-sm"></div>
            <div class="text-uppercase text-jc-grey">
              <p class="q-mb-none">{{ i.value }}</p>
            </div>
          </div>
        </div>

      </div>

      <q-separator/>

      <div v-if="airline.airlineOptions.length > 0">
        <div class="q-px-lg q-pb-lg q-mt-md">
          <div class="text-subtitle1 q-pb-sm">{{ $t("label.options") }}</div>
          <span class="options q-mr-sm"
            v-for="service in airline.airlineOptions"
            :key="service['@id']"
          >{{ service.optional }} <small>+{{ service.fare }}€</small></span>
        </div>

        <q-separator/>
      </div>

      <div class="q-px-md q-pb-lg q-mt-md">

        <div v-if="airline.pictures.length > 0">
          <b class="q-mx-md text-h6 underlined">{{ $t("label.photoGallery") }}</b>

          <q-carousel
            v-model="slide"
            animated
            swipeable
            arrows
            navigation
            infinite
          >
            <q-carousel-slide v-for="(item,index) in airline.pictures" :key="index" :name="index" class="column no-wrap flex-center">
              <q-img :src="$store.state.baseAssetUrl + item.imageName" />
            </q-carousel-slide>
          </q-carousel>
        </div>

        <company-show-certificates
          class="q-mt-xl"
          :company="company"
          v-if="
            company.operatedBy ||
            company.AOCCertificate ||
            company.insuranceCertificate ||
            company.salePolicyPdf
          "
        />

        <show-certifications-wrapper
          :certifications="company.certifications"
          v-if="company.certifications.length > 0"
          class="offset-sm-1 certifications"
        />

      </div>

    </div>

    <div class="row justify-center">

      <show-legal-notice
        class="col-12 q-mx-auto q-px-md q-mt-lg legal"
      />
    </div>
    <!-- <base-page-scroller /> -->
  </q-page>
</template>

<script>
import scrollTopMixin from 'mixins/scrollTopMixin'
import byStringMixin from 'mixins/byStringMixin'
import structuredDataMixin from 'mixins/structuredDataMixin'
import { StructuredData } from '@/composables/structuredData'
import { Loading, useMeta } from 'quasar'
import { useStore } from 'vuex'

import CompanyShowCertificates from 'components/CompanyShowCertificates'
import AirlineShowHead from 'components/AirlineShowHead'
import ShowCertificationsWrapper from 'components/ShowCertificationsWrapper'
import ShowLegalNotice from 'components/ShowLegalNotice'
import FlightSearchResultBookingBtn from 'components/airline/FlightSearchResultBookingBtn'
import BaseLegPrice from 'components/airline/BaseLegPrice'

export default {
  name: 'PageAirlineShow',
  mixins: [
    byStringMixin,
    scrollTopMixin,
    structuredDataMixin
  ],
  components: {
    FlightSearchResultBookingBtn,
    CompanyShowCertificates,
    AirlineShowHead,
    ShowCertificationsWrapper,
    ShowLegalNotice,
    BaseLegPrice
  },
  data () {
    return {
      slide: 0
    }
  },
  // meta () {
  //   return {
  //     title: this.title + this.$store.getters['meta/appendedTitle'],
  //     script: {
  //       ldJson: {
  //         type: 'application/ld+json',
  //         innerHTML: JSON.stringify(this.getCompanyStructuredData(this.company))
  //       }
  //     }
  //   }
  // },

  setup(){
    const {getCompanyStructuredData} = StructuredData()
    const $store = useStore()

    useMeta(()=>{
      if(!$store.state.airline || !$store.state.company) return;
      let al = $store.state.airline.current

      return {
        title: al.airlineCategory.name + ' ' + al.airportStart.cityName + '-' + al.airportArrival.cityName + $store.getters['meta/appendedTitle'],
        meta: {
          description: {
            name: 'description',
            content: $store.state.airline.current.translations.en.description?.replaceAll(/<.*?>/g,"")
          },
        },
        script: {
          ldJson: {
            type: 'application/ld+json',
            innerHTML: JSON.stringify(getCompanyStructuredData($store.state.company.current))
          }
        }
      }
    })
  },
  async preFetch ({ store, currentRoute, redirect }) {

    // GET AIRLINE
    let airlinePromise = new Promise((resolve) => {
      store.dispatch('fetchItems', {
        url: '/api/airlines/' + currentRoute.params.id
      })
      .then(r => {
        store.commit('mutate', {
          property: 'airline.current',
          value: r.data
        })
        // GET COMPANY
        store.dispatch('fetchItems', { url: '/api/companies/' + r.data.ownedBy.id })
        .then(r => {
          store.commit('mutate', {property: 'company', value: r.data})
          resolve()
        })
      })
      .catch(() => {})
    })

    await Promise.all([airlinePromise])
  },

  async created () {
    Loading.show()

    // GET REDIRECTION TEXT
    let textPromise = this.$store.dispatch('fetchItem', {
      url: '/api/static_contents/redirection',
      commit: {
        property: 'redirection'
      }
    })
    .then((r) => {
    })
    .catch(() => {
      redirect('/')
    })

    // GET AIRLINE
    let airlinePromise = new Promise((resolve) => {
      this.$store.dispatch('fetchItems', {
        url: '/api/airlines/' + this.$route.params.id
      })
      .then(r => {
        this.$store.commit('mutate', {
          property: 'airline.current',
          value: r.data
        })
        // GET COMPANY
        this.$store.dispatch('fetchItems', { url: '/api/companies/' + r.data.ownedBy.id })
        .then(r => {
          this.$store.commit('mutate', {
            property: 'company.current',
            value: r.data
          })
          resolve()
        })
      })
      .catch(() => {
      // IF ERROR, REDIRECT
        Loading.hide()
        redirect('/')
      })
    })

    await Promise.all([textPromise, airlinePromise])
    // IF GOOD, HIDE THE LOADER
    Loading.hide()
  },
  computed: {
    items () {
      return [
        'ageMinimum',
        'minPassengers',
        'maxPassengers',
        'type'
      ]
    },
    description () { return this.$transFromApi({ translations: this.airline.translations }, 'description') },
    information () { return this.$transFromApi({ translations: this.airline.translations }, 'information') },
    restriction () { return this.$transFromApi({ translations: this.airline.translations }, 'restriction') },
    company () {
      if(!this.$store.state.company) return "";
      return this.$store.state.company.current
    },
    airline () {
      if(!this.$store.state.airline) return "";
      return this.$store.state.airline.current
    },
    title () {
      return this.category + ' ' + this.airline.airportStart.cityName + ' ' + this.airline.airportArrival.cityName
    },
    category () {
      if (this.airline.airlineCategory) {
        return this.airline.airlineCategory.name
      }
      return ''
    },
    hasDescriptionTexts () {
      return (this.description !== '' || this.information !== '' || this.restriction !== '')
    },

    details () {
      let r = []


      if (this.items) {
        for (let index = 0; index < this.items.length; index++) {
          let property = this.items[index]
          let value = this.airline[property]
          // let caption = this.$te('aircraft.' + property + '_unit') ? this.$t('aircraft.' + property + '_unit') : null
          let caption = null
          if (value !== null && value !== undefined) {
            let label = this.$t('details.' + property)

            r.push({
              label: label,
              value: value,
              caption: caption
            })
          }
        }
      }
      return r
    }
    // profile () {
    //   return this.$transFromApi(this.company, 'profile')
    // }
  }
}
</script>

<style lang="stylus" scoped>@require '../css/app.styl';
.wrapper {
  max-width: 820px;
  margin-left: auto;
  margin-right: auto;
}

.shadow {
  box-shadow: 0px 4px 30px rgba(0, 0, 0, 0.05);
}

.certifications {
  @media screen and (min-width: $breakpoint-xs) {
    margin-left: 8.3333%;
  }
}

h1{
  font-weight: 700;
  font-size: 28px;
  margin: 0;
  line-height: 2.6rem;

  @media screen and (max-width: $breakpoint-xs) {
    font-size: 24px;
    line-height: 2rem;
  }
}

h2{
  margin: 0;
  font-size: 20px;
  line-height: 1.5rem;
  color: var(--q-color-info);

  @media screen and (max-width: $breakpoint-xs) {
    font-size: 18px;
    line-height: 1.5rem;
  }
}

.airline-label{
  font-weight: 600;
  display: inline-block;
  background-color: var(--q-primary);
  text-transform: uppercase;
  padding: 5px 10px;
  font-size: 18px;
  border-radius: 6px;
  margin-bottom: 5px;
}
.underlined{
  border-bottom: 2px solid var(--q-primary)
}
</style>

<style>
.slotWrapper{
  display: none;
}
.options{
  padding: 2px 6px;
  background: #000;
  color: #fff;
  border-radius: 4px;
  white-space: nowrap;
  margin-bottom: 6px;
  display: inline-block;
}
@media (max-width:1024px){
  .airlineinfo{
    display:grid;
    grid-gap: 2rem;
    text-align: left;
  }
}
</style>
