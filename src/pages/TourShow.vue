<template>
  <q-page v-if="tour && company">
    <!-- <show-page-title
        class="col-12 col-md-10 col-lg-8 q-pb-lg"
        :label="$t('label.air_operators')"
        :class-t="'font-weight: 600; font-size: 28px; line-height: 16px;'"
      /> -->
    <div
      class="bg-white wrapper shadow"
    >
      <!-- <h2>{{ $t("title.tour") }}</h2>
      <h1>{{ tour.title }}</h1> -->
      <tour-show-head :company="company" :tour="tour"></tour-show-head>

      <div class="q-px-md q-py-lg row items-center text-right tourinfo">

        <div class="col-grow text-left">
          <h2 class="tour-label">{{ $t("title.tour") }}</h2>
          <h1>{{ tour.title }}</h1>
          <div class="text-left">{{category}}</div>
        </div>

        <div class="col-xs-12 col-md-auto q-mr-lg">
          <base-leg-price
            :price="tour.fare"
            :pricingType="tour.pricingType"
            :maxPassengers="tour.maxPassengers"
            :isEstimatedPrice="false"
            class=""
          ></base-leg-price>
        </div>

        <div class="col-xs-12 col-md-auto">
          <flight-search-result-booking-btn
            :tourLink="tour.tourLink"
            :ownerWebsite="tour.ownedBy.websiteUrl"
            :text="redirection"
            class="col-grow"
          ></flight-search-result-booking-btn>

          <div v-if="tour.promoCode" class="promocode q-mt-lg">
            <small>{{ $t("label.promo_code") }} </small>
            {{ tour.promoCode }}
          </div>
        </div>
      </div>

      <q-separator/>

      <div v-if="tour.pictures.length > 0" class="q-mt-md">
        <b class="q-mx-md text-h6 q-mt-md underlined">{{ $t("label.photoGallery") }}</b>

        <q-carousel
          v-model="slide"
          arrows
          navigation
          infinite
        >
          <q-carousel-slide v-for="(item,index) in tour.pictures" :key="index" :name="index" class="column no-wrap flex-center">
            <q-img :src="$store.state.baseAssetUrl + item.imageName" />
          </q-carousel-slide>
        </q-carousel>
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

      <div class="q-px-lg q-pb-lg q-mt-md" v-if="tour.tourOptions.length > 0">
        <b class="col text-h6 underlined ">{{ $t("label.options") }}</b>
        <div class="q-mt-md" style="word-break: break-word;">
          <span class="col-auto options q-mr-sm"
            v-for="service in tour.tourOptions"
            :key="service['@id']"
          >{{ service.optional }} <small>+{{ service.fare }}€</small></span>
        </div>
      </div>

      <div class="q-px-md q-pb-lg q-mt-md">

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
import { Loading } from 'quasar'

import { useStore } from 'vuex'
import { useMeta } from 'quasar'


// import CompanyShowTours from 'components/CompanyShowTours'
// import CompanyShowAirlines from 'components/CompanyShowAirlines'
// import CompanyShowAircrafts from 'components/CompanyShowAircrafts'
import CompanyShowCertificates from 'components/CompanyShowCertificates'
import TourShowHead from 'components/TourShowHead'
// import CompanyShowInfoProfile from 'components/CompanyShowInfoProfile'
import ShowCertificationsWrapper from 'components/ShowCertificationsWrapper'
// import ShowInfoPayment from 'components/ShowInfoPayment'
import ShowLegalNotice from 'components/ShowLegalNotice'
// import ShowPageEmptyLegs from 'components/ShowPageEmptyLegs'
// import ShowPageTitle from '../components/ShowPageTitle'
import FlightSearchResultBookingBtn from 'components/tour/FlightSearchResultBookingBtn'
import BaseLegPrice from 'components/tour/BaseLegPrice'

export default {
  name: 'PageTourShow',
  mixins: [
    byStringMixin,
    scrollTopMixin,
    structuredDataMixin,
    // createMetaMixin()
  ],
  components: {
    FlightSearchResultBookingBtn,
    // ShowPageTitle,
    // CompanyShowAircrafts,
    // CompanyShowTours,
    // CompanyShowAirlines,
    CompanyShowCertificates,
    TourShowHead,
    // CompanyShowInfoProfile,
    ShowCertificationsWrapper,
    // ShowInfoPayment,
    ShowLegalNotice,
    BaseLegPrice
    // ShowPageEmptyLegs
  },
  data () {
    return {
      slide: 0
    }
  },

  // meta () {
  //   return {
  //     title:"blabla1",
  //     // title: this.title + this.$store.getters['meta/appendedTitle'],
  //     description: this.description(),
  //     script: {
  //       ldJson: {
  //         type: 'application/ld+json',
  //         innerHTML: JSON.stringify(this.getCompanyStructuredData(this.company))
  //       },
  //       ldJsonTour: {
  //         type: 'application/ld+json',
  //         innerHTML: JSON.stringify(this.getTourStructuredData(this.tour))
  //       }
  //     }
  //   }
  // },

  setup(){
    const {getTourStructuredData, getCompanyStructuredData, getTourDescription} = StructuredData()
    const $store = useStore()

    useMeta(()=>{
      if(!$store.state.tour || !$store.state.company) return;

      return {
        title: $store.state.tour.current.title + $store.getters['meta/appendedTitle'],
        meta: {
          description: {
            name: 'description',
            content: getTourDescription($store.state.tour)
          },
        },
        script: {
          ldJson: {
            type: 'application/ld+json',
            innerHTML: JSON.stringify(getCompanyStructuredData($store.state.company.current))
          },
          ldJsonTour: {
            type: 'application/ld+json',
            innerHTML: JSON.stringify(getTourStructuredData($store.state.tour.current))
          }
        }
      }
    })
  },
  async preFetch ({ store, currentRoute, redirect }) {

    let metaPromise = new Promise(async (resolve) => {

      // GET TOUR
      store.dispatch('fetchItems', {
        url: '/api/tours/' + currentRoute.params.id
      })
      .then(async r => {
        store.commit('mutate', {property: 'tour.current', value: r.data})

        // GET COMPANY
        await store.dispatch('fetchItems', {
          url: '/api/companies/' + r.data.ownedBy.id,
          commits:{"company.current": "data"}
        })
        // .then(async ro => {
        //   store.commit('mutate', {property: 'company',value: ro.data})
        resolve()
        // })
        // .catch(err => {
        //   console.error(err)
        // })

      })
      .catch((err) => { console.error(err) })
    })

    await Promise.all([metaPromise])
  },
  async created () {
    Loading.show()
    // console.log("%ccreated","color:red");

    // GET REDIRECTION TEXT
    let textPromise = this.$store.dispatch('fetchItem', {
      url: '/api/static_contents/redirection',
      commit: {
        property: 'redirection'
      }
    })
    .then((r) => {
      // console.log(r)
    })
    .catch(() => {
      redirect('/')
    })

    // GET TOUR
    let tourPromise = new Promise((resolve) => {
      this.$store.dispatch('fetchItems', {
        url: '/api/tours/' + this.$route.params.id
      })
        .then(r => {
          this.$store.commit('mutate', {
            property: 'tour.current',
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
            .catch(err => {
              console.error(err)
            })
        })
        .catch(() => {
        // IF ERROR, REDIRECT
          Loading.hide()
          redirect('/')
        })
    })

    await Promise.all([textPromise, tourPromise])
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
    description () { return this.$transFromApi({ translations: this.tour.translations }, 'description') },
    information () { return this.$transFromApi({ translations: this.tour.translations }, 'information') },
    restriction () { return this.$transFromApi({ translations: this.tour.translations }, 'restriction') },
    company () {
      if(!this.$store.state.company) return "";
      return this.$store.state.company.current
    },
    tour () {
      // console.log("%cDEBUG tour","color:lime");
      // console.log( this.$store.state);
      if(!this.$store.state.tour) return "";
      return this.$store.state.tour.current
    },
    redirection (){
      // console.log("%cDEBUG redireciton","color:lime");
      // console.log(this.$store.state.redirection);
      if(!this.$store.state.redirection) return null;
      return this.$store.state.redirection.translations
    },
    title () {
      return this.tour.title
    },
    category () {
      if (this.tour.tourCategory) {
        return this.tour.tourCategory.name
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
          let value = this.tour[property]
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

.tour-label{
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
.promocode {
  border: 2px dashed #bbb;
  padding: 0.5rem;
  text-align: center;
  position: relative;
  border-radius: 4px;
  font-family: monospace;
  text-transform: uppercase;
}

.promocode small {
  position: absolute;
  top: -8px;
  background: white;
  left: 0;
  right: 0;
  width: 92px;
  margin: auto;
  font-size: 10px;
  user-select: none;
  font-family: sans-serif;
}



@media (max-width:1024px){
  .tourinfo{
    display:grid;
    grid-gap: 2rem;
    text-align: left;
  }
}
</style>
