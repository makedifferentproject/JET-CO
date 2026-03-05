<template>
  <q-page v-if="aircraft">
    <!-- <show-page-title
        class="col-12 col-md-10 col-lg-8 q-pb-lg"
        :label="$t('label.aircraft')"
        :class-t="'font-weight: 600; font-size: 28px; line-height: 16px;'"
      /> -->
    <div
      class="bg-white wrapper"
    >
      <aircraft-show-head :aircraft="aircraft" />

      <div class="q-px-md q-pb-lg q-mt-md">
        <div class="row q-col-gutter-sm">
          <div class="col-12 col-sm-8 col-md-9">
            <aircraft-show-info-profile :aircraft="aircraft" />
          </div>

          <div
            v-if="company.paymentModes.length > 0"
            class="col-12 col-sm-4 col-md-3"
          >
            <show-info-payment :payment-modes="company.paymentModes" />
          </div>
        </div>

        <show-certifications-wrapper
          :certifications="company.certifications"
          v-if="company.certifications.length > 0"
          class="certifications"
        />

      </div>
    </div>

    <aircraft-show-gallery
      v-if="aircraft.pictures.length > 0"
      class="q-mt-lg bg-white q-px-md q-pb-md wrapper"
      :pictures="aircraft.pictures"
    />
    <div class="row justify-center">
      <show-page-empty-legs
        v-if="$store.state.emptyLegs.all.length > 0"
        class="col-12 col-md-10 col-lg-8 q-mt-lg"
        :emptyLegs="$store.state.emptyLegs.all"
      />

      <show-legal-notice
        class="col-12 q-mx-auto q-px-md q-mt-lg legal"
      />
    </div>
  </q-page>
</template>

<script>
import { Loading } from 'quasar'
import scrollTopMixin from 'mixins/scrollTopMixin'
import structuredDataMixin from 'mixins/structuredDataMixin'
import { useStore } from 'vuex'
import { useMeta } from 'quasar'
import { StructuredData } from '@/composables/structuredData'

import AircraftShowGallery from 'components/AircraftShowGallery'
import AircraftShowHead from 'components/AircraftShowHead'
import AircraftShowInfoProfile from 'components/AircraftShowInfoProfile'
import ShowCertificationsWrapper from 'components/ShowCertificationsWrapper'
import ShowLegalNotice from 'components/ShowLegalNotice'
import ShowInfoPayment from 'components/ShowInfoPayment'
import ShowPageEmptyLegs from 'components/ShowPageEmptyLegs'
// import ShowPageTitle from '../components/ShowPageTitle'

export default {
  name: 'PageAircraftShow',
  mixins: [
    scrollTopMixin,
    structuredDataMixin
  ],
  components: {
    AircraftShowGallery,
    AircraftShowHead,
    AircraftShowInfoProfile,
    ShowCertificationsWrapper,
    ShowLegalNotice,
    ShowInfoPayment,
    ShowPageEmptyLegs
    // ShowPageTitle
  },
  // meta () {
  //   return {
  //     title: this.title + this.$store.getters['meta/appendedTitle'],
  //     script: {
  //       ldJson: {
  //         type: 'application/ld+json',
  //         innerHTML: this.structuredData
  //       }
  //     }
  //   }
  // },
    setup(){
    const {getAircraftStructuredData} = StructuredData()
    const $store = useStore()

    useMeta(()=>{
      if(!$store.state.aircraft) return;

      let air = $store.state.aircraft.current
      return {
        title: (typeof air?.model != "undefined") ? air?.registrationNumber + ' - ' + air?.model?.modelFullName : air?.registrationNumber + $store.getters['meta/appendedTitle'],
        script: {
          ldJson: {
            type: 'application/ld+json',
            innerHTML: JSON.stringify(getAircraftStructuredData($store.state.aircraft.current))
          }
        }
      }
    })
  },
  preFetch ({ store, currentRoute, redirect }) {

    return store.dispatch('fetchItems', {
      url: '/api/aircrafts?ownedBy.isAircraftPageVisible=true&itemsPerPage=1&slug=' + currentRoute.params.slug
    })
    .then(r => {
      if (r.data['hydra:member'].length === 1) {
        store.commit('mutate', {
          property: 'aircraft',
          value: r.data['hydra:member'][0]
        })
        return r.data['hydra:member'][0]
      } else {
        redirect('/')
      }
    })
    .then(aircraft => {
      return store.dispatch('fetchItems', {
        url: '/api/empty_legs?endReservationDate[after]=now&reserved=false&itemsPerPage=15&aircraft.id=' + aircraft.id,
        commits: {
          'emptyLegs.all': 'hydra:member',
          'emptyLegs.view': 'hydra:view',
          'emptyLegs.totalItems': 'hydra:totalItems'
        }
      })
        .then(r => {
          Loading.hide()
        })
    })
    .catch(() => {
      Loading.hide()
      redirect('/')
    })
  },
  async created () {
    Loading.show()
    let aircraftsPromise = new Promise((resolve)=>{

      this.$store.dispatch('fetchItems', {
        url: '/api/aircrafts?ownedBy.isAircraftPageVisible=true&itemsPerPage=1&slug=' + this.$route.params.slug
      })
      .then(r => {
        if (r.data['hydra:member'].length === 1) {
          this.$store.commit('mutate', {
            property: 'aircraft.current',
            value: r.data['hydra:member'][0]
          })
          return r.data['hydra:member'][0]
          resolve()
        } else {
          Loading.hide()
          redirect('/')
        }
      })
      .then(aircraft => {
        return this.$store.dispatch('fetchItems', {
          url: '/api/empty_legs?endReservationDate[after]=now&reserved=false&itemsPerPage=15&aircraft.id=' + aircraft.id,
          commits: {
            'emptyLegs.all': 'hydra:member',
            'emptyLegs.view': 'hydra:view',
            'emptyLegs.totalItems': 'hydra:totalItems'
          }
        })
          .then(r => {
            Loading.hide()
          })
      })
      .catch(() => {
        Loading.hide()
        redirect('/')
      })

    })


    await Promise.all([aircraftsPromise])
    // IF GOOD, HIDE THE LOADER
    Loading.hide()
  },

  computed: {
    aircraft () {
      if(!this.$store.state.aircraft.current) return "";
      return this.$store.state.aircraft.current
    },
    company () {
      return this.aircraft.ownedBy
    },
    title () {
      return this.aircraft.model ? this.aircraft.registrationNumber + ' - ' + this.aircraft.model.modelFullName : this.aircraft.registrationNumber
    },
    // debug () {
    //   return JSON.stringify(this.aircraft, null, 2)
    // },
    structuredData () {
      // https://stackoverflow.com/questions/32560914/position-property-required-for-itemlist-with-product-list-items
      let data = {
        '@context': 'http://schema.org',
        '@type': 'Vehicle',
        name: this.title,
        brand: this.getCompanyStructuredData(this.aircraft.ownedBy),
        seatingCapacity: this.aircraft.seatsAvailable,
        productionDate: this.aircraft.yearOfRelease,
        vehicleEngine: this.aircraft.model.engineType,
        vehicleIdentificationNumber: this.aircraft.registrationNumber,
        vehicleSeatingCapacity: this.aircraft.seatsAvailable,
        model: this.aircraft.model.modelFullName
      }

      data.description = this.aircraft.translations.en.profile ? this.aircraft.translations.en.profile : this.title

      let image = this.aircraft.pictures.length > 0 ? this.aircraft.pictures[0].imageName : null

      if (image) {
        data.image = image
      }

      return JSON.stringify(data)
    }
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
</style>
