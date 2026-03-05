<template>
  <q-page v-if="company">
    <!-- <show-page-title
        class="col-12 col-md-10 col-lg-8 q-pb-lg"
        :label="$t('label.air_operators')"
        :class-t="'font-weight: 600; font-size: 28px; line-height: 16px;'"
      /> -->
    <div
      class="bg-white wrapper shadow"
    >
      <company-show-head :company="company"></company-show-head>
      <div class="q-px-md q-pb-lg q-mt-md">
        <div class="row q-col-gutter-sm justify-center q-mt-md">
          <div
            v-if="profile.length > 0"
            class="col-12 col-sm-8 col-md-9"
          >
            <company-show-info-profile :profile="profile" />
          </div>

          <div
            v-if="company.paymentModes.length > 0"
            class="col-12 col-sm-4 col-md-3"
          >
            <show-info-payment :payment-modes="company.paymentModes" />
          </div>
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

    <company-show-aircrafts
      v-if="aircrafts.length > 0"
      class="q-mt-xl bg-white q-px-md q-pb-md wrapper shadow"
    />

    <company-show-airlines
      v-if="company.airlines.length > 0"
      class="q-mt-xl bg-white q-px-md q-pb-md wrapper shadow"
      :company="company"
      :airlines="company.airlines"
    />

    <company-show-tours
     v-if="company.tours.length > 0"
      class="q-mt-xl bg-white q-px-md q-pb-md wrapper shadow"
      :company="company"
      :tours="company.tours"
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
    <!-- <base-page-scroller /> -->
  </q-page>
</template>

<script>
import scrollTopMixin from 'mixins/scrollTopMixin'
import structuredDataMixin from 'mixins/structuredDataMixin'
import { Loading } from 'quasar'
import { useStore } from 'vuex'
import { useMeta } from 'quasar'
import { StructuredData } from '@/composables/structuredData'

import CompanyShowTours from 'components/CompanyShowTours'
import CompanyShowAirlines from 'components/CompanyShowAirlines'
import CompanyShowAircrafts from 'components/CompanyShowAircrafts'
import CompanyShowCertificates from 'components/CompanyShowCertificates'
import CompanyShowHead from 'components/CompanyShowHead'
import CompanyShowInfoProfile from 'components/CompanyShowInfoProfile'
import ShowCertificationsWrapper from 'components/ShowCertificationsWrapper'
import ShowInfoPayment from 'components/ShowInfoPayment'
import ShowLegalNotice from 'components/ShowLegalNotice'
import ShowPageEmptyLegs from 'components/ShowPageEmptyLegs'
// import ShowPageTitle from '../components/ShowPageTitle'

export default {
  name: 'PageCompanyShow',
  mixins: [
    scrollTopMixin,
    structuredDataMixin
  ],
  components: {
    // ShowPageTitle,
    CompanyShowAircrafts,
    CompanyShowTours,
    CompanyShowAirlines,
    CompanyShowCertificates,
    CompanyShowHead,
    CompanyShowInfoProfile,
    ShowCertificationsWrapper,
    ShowInfoPayment,
    ShowLegalNotice,
    ShowPageEmptyLegs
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
      if(!$store.state.company.current) return;

      return {
        title: $store.state.company.current.name + $store.getters['meta/appendedTitle'],
        // meta: {
        //   description: {
        //     name: 'description',
        //     content: $store.state.company.current.translations.en.description
        //   },
        // },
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
    // Loading.show()
    let company = store.dispatch('fetchItems', {
      url: '/api/companies/' + currentRoute.params.id,
      commits:{
        "company.current": "data"
      }
    });
    // .then(r => {
    //   store.commit('mutate', {
    //     property: 'company.current',
    //     value: r.data
    //   })
    // })

    let aircrafts = store.dispatch('fetchItems', {
      url: `/api/aircrafts?itemsPerPage=12&ownedBy.isAircraftPageVisible=true&ownedBy.id=${currentRoute.params.id}&properties[]=registrationNumber&properties[]=model&properties[]=pictures&properties[]=slug`,
      commits: {
        'aircraft.all': 'hydra:member',
        'aircraft.view': 'hydra:view',
        'aircraft.totalItems': 'hydra:totalItems'
      }
    })
    let emptyLegs = store.dispatch('fetchItems', {
      url: '/api/empty_legs?endReservationDate[after]=now&reserved=false&itemsPerPage=15&aircraft.ownedBy.id=' + currentRoute.params.id,
      commits: {
        'emptyLegs.all': 'hydra:member',
        'emptyLegs.view': 'hydra:view',
        'emptyLegs.totalItems': 'hydra:totalItems'
      }
    })

    return Promise.all([company, aircrafts, emptyLegs]).then(r => {
      // Loading.hide()
    })
    .catch(() => {
      // Loading.hide()
      redirect('/')
    })
  },
  async created(){
    Loading.show()

    let company = this.$store.dispatch('fetchItems', {
      url: '/api/companies/' + this.$route.params.id
    })
    .then(r => {
      this.$store.commit('mutate', {
        property: 'company.current',
        value: r.data
      })
    })

    let aircrafts = this.$store.dispatch('fetchItems', {
      url: `/api/aircrafts?itemsPerPage=12&ownedBy.isAircraftPageVisible=true&ownedBy.id=${this.$route.params.id}&properties[]=registrationNumber&properties[]=model&properties[]=pictures&properties[]=slug`,
      commits: {
        'aircraft.all': 'hydra:member',
        'aircraft.view': 'hydra:view',
        'aircraft.totalItems': 'hydra:totalItems'
      }
    })
    let emptyLegs = this.$store.dispatch('fetchItems', {
      url: '/api/empty_legs?endReservationDate[after]=now&reserved=false&itemsPerPage=15&aircraft.ownedBy.id=' + this.$route.params.id,
      commits: {
        'emptyLegs.all': 'hydra:member',
        'emptyLegs.view': 'hydra:view',
        'emptyLegs.totalItems': 'hydra:totalItems'
      }
    })

    return Promise.all([company, aircrafts, emptyLegs]).then(r => {
      Loading.hide()
    })
    .catch(() => {
      Loading.hide()
      redirect('/')
    })
  },
  computed: {
    aircrafts () {
      return this.$store.state.aircraft.all// .filter(a => a.pictures.length > 0)
    },
    company () {
      return this.$store.state.company.current
    },
    title () {
      return this.company.name
    },
    profile () {
      return this.$transFromApi(this.company, 'profile')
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
