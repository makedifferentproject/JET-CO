<template>
  <transition
    appear
    enter-active-class="animated fadeInUp"
    leave-active-class="animated fadeOut"
  >
    <div class="bg-white shadow-2 q-my-md flight-search-result-item">
      <div class="row">
        <div class="col-xs-5 relative-position">
          <div class="aircraft-more-details-icon text-uppercase" @click="showDetails = !showDetails">
            <q-icon name="'search'" />
          </div>
          <q-img
            :src="
            !hasAircraftImage
              ? `/statics/${fallbackImageName}`
              : $store.state.baseAssetUrl + picture
            "
            alt=""
            srcset=""
            class="img-aircraft cursor-pointer"
            style="height: 100%;"
            :ratio="16 / 9"
            sizes="40vw"
            @click="showDetails = !showDetails"
          >
          </q-img>
        </div>
        <div class="col-xs-7 row column">
          <div class="q-pl-md col q-pr-sm column justify-around">
            <div class="row items-center" style="height:60px;">
              <div class="col-xs-6">
                <router-link :to="{name: 'company_show',params: { slug: company.slug , id: company.id }}">
                  <base-leg-logo-company
                    :company="company"
                  ></base-leg-logo-company>
                </router-link>
              </div>
              <div class="col-xs-6">
                <div class="flex justify-end">
                  <base-leg-duration
                    :label="localizedDuration"
                  ></base-leg-duration>
                  <div v-if="hasStops">
                    <q-icon name="local_gas_station" size="1.2rem" />
                    <q-tooltip>{{ $t("label.stopover") }}</q-tooltip>
                  </div>
                </div>
              </div>
            </div>

            <h5 class="q-my-sm">{{ title }}</h5>

            <base-leg-price
              :price="price"
              :pricingType="pricingType"
              :maxPassengers="maxPassengers"
              :isEstimatedPrice="isEstimatedPrice"
              class="q-my-md"
            ></base-leg-price>

            <div class="row justify-end q-mb-md">
              <slot></slot>
            </div>
          </div>
        </div>
      </div>

      <!-- bottom bar -->
      <div class="row">
        <div
          class="bg-jc-yellow aircraft-yellow-banner q-py-xs q-px-sm text-uppercase text-weight-medium ellipsis justify-between flex col-5"
        >
          <div>
            {{ category }}
          </div>
          <div>
            {{ type }}
          </div>
        </div>
        <div
          class="bg-grey-2 q-px-sm text-uppercase text-weight-bold ltsp-sm bottom-banner row col-7"
        >
          <div class="col row full-height items-center no-wrap ellipsis">
            <base-leg-icon-aircraft
              image="/statics/seats.svg"
              :label="$t('aircraft.seatsAvailable')"
            >
              <span>{{ passengers }}</span>
            </base-leg-icon-aircraft>
            <!-- <base-leg-icon-aircraft
              v-for="service in aircraft.aircraftServices"
              :key="service['@id']"
              :image="$store.state.baseAssetUrl + service.icon.imageName"
              :label="$transFromApi(service, 'label')"
            ></base-leg-icon-aircraft> -->
          </div>
          <div class="text-right vertical-middle row items-center q-ml-sm">
            <q-img
              :src="showDetailsIcon"
              class="vertical-middle cursor-pointer"
              style="width:16px;"
              @click="showDetails = !showDetails"
            ></q-img>
          </div>
        </div>
      </div>

      <q-expansion-item
        v-model="showDetails"
        header-style="display:none"
        class="col-12 bg-grey-2"
      >
        <div class="q-py-lg jc-aircraft-details">
          <base-tour-details
            :resultData="resultData"
          ></base-tour-details>
        </div>
      </q-expansion-item>
    </div>

  </transition>
</template>

<script>
import srcsetMixin from 'mixins/srcsetMixin'
import BaseTourDetails from 'components/tour/BaseTourDetails'
import BaseLegPrice from 'components/tour/BaseLegPrice'

export default {
  name: 'BaseLeg',
  components: {
    BaseTourDetails,
    BaseLegPrice
  },
  mixins: [
    srcsetMixin
  ],
  props: {
    resultData: { type: Object },
    company: { type: Object, required: true },
    price: { type: Number },
    pricingType: { type: String },
    title: { type: String },
    type: { type: String },
    picture: { type: String },
    category: { type: String },
    passengers: { type: String },
    duration: { type: String },
    totalDuration: { type: Number },
    maxPassengers: { type: Number },
    fallbackImageName: { type: String,
      default () {
        return 'private_jet.jpg'
      }
    },
    isEstimatedPrice: {
      type: Boolean,
      default () {
        return false
      }
    },
    hasStops: {
      type: Boolean,
      default () {
        return false
      }
    }
  },
  computed: {
    localizedDuration () {
      let h = 0
      let min = this.duration
      if (this.duration > 60) {
        h = Math.floor(this.duration / 60)
        min = this.duration - (h * 60)
      }
      return `${h > 0 ? h + ' H' : ''} ${min} MIN`
    },
    hasAircraftImage () {
      return this.picture !== ''
    },
    showDetailsIcon () {
      return !this.showDetails ? '/statics/plus.svg' : '/statics/minus.svg'
    }
  },
  data () {
    return {
      showDetails: false
    }
  }
}
</script>

<style lang="stylus" scoped>@require '../../css/app.styl';
.flight-search-result-item
  font-size 10px
  line-height 1.2

  @media screen and (min-width: $breakpoint-xs)
    font-size $body-font-size

.jc-aircraft-category
  color #fff
  position absolute
  top 8px
  left 5px
  z-index 2
  border 1px solid #fff
  border-radius 100px
  padding 1px 7px 0
  text-transform uppercase

  &.jc-black
    border-color #222
    color #222

  @media screen and (min-width: $breakpoint-xs)
    top 15px
    left 15px
    padding 4px 15px

.jc-badge
  border-radius 10px

.jc-badge, .jc-aircraft-category, .text-caption
  @media screen and (max-width: $breakpoint-xs)
    font-size 0.6rem

.aircraft-yellow-banner
  @media screen and (min-width: $breakpoint-xs)
    font-weight bold

</style>
