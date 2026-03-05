<template>
  <transition
    appear
    enter-active-class="animated fadeInUp"
    leave-active-class="animated fadeOut"
  >
    <div class="bg-white shadow-2 q-my-md flight-search-result-item">
      <div class="row">
        <div class="col-xs-5 relative-position">
          <div
            :class="{
              'jc-aircraft-category': true,
              'jc-black': !hasAircraftImage
            }"
            v-if="aircraft.aircraftCategory"
          >
            {{ aircraft.aircraftCategory.name }}
          </div>
          <div class="aircraft-more-details-icon text-uppercase" @click="showDetails = !showDetails">
            <q-icon name="'search'" />
          </div>
          <q-img
            :src="
              !hasAircraftImage
                ? `/statics/${fallbackImageName}`
                : $store.state.baseAssetUrl + aircraft.pictures[0].imageName
            "
            :alt="aircraft.model.modelFullName"
            :srcset="hasAircraftImage ? getSrcset(aircraft.pictures[0]) : ''"
            class="img-aircraft cursor-pointer"
            :ratio="16 / 9"
            sizes="40vw"
            @click="showDetails = !showDetails"
          >
          </q-img>
        </div>
        <div class="col-xs-7 row column">
          <div class="q-pl-md col q-pr-sm column justify-around">
            <div class="row items-center">
              <div class="col-xs-6">
                <base-leg-logo-company
                  :company="company"
                ></base-leg-logo-company>
              </div>
              <div class="col-xs-6">
                <div class="flex justify-end" v-if="localizedDurations">
                  <base-leg-duration
                    :label="localizedDurations[0][$i18n.locale]"
                  ></base-leg-duration>
                  <div v-if="hasStops">
                    <q-icon name="local_gas_station" size="1.2rem" />
                    <q-tooltip>{{ $t("label.stopover") }}</q-tooltip>
                  </div>
                </div>
              </div>
            </div>
            <base-leg-price
              :price="price"
              :isEstimatedPrice="isEstimatedPrice"
              class="q-mt-md"
            ></base-leg-price>
            <div class="row justify-end">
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
            {{ aircraft.model.modelFullName }}
          </div>
          <div>
            {{ aircraft.registrationNumber }}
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
              <span>{{ aircraft.seatsAvailable }}</span>
            </base-leg-icon-aircraft>
            <base-leg-icon-aircraft
              v-for="service in aircraft.aircraftServices"
              :key="service['@id']"
              :image="$store.state.baseAssetUrl + service.icon.imageName"
              :label="$transFromApi(service, 'label')"
            ></base-leg-icon-aircraft>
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
          <base-aircraft-details
            :aircraft="aircraft"
            :company="company"
            :estimatedCarbonFare="estimatedCarbonFare"
          ></base-aircraft-details>
        </div>
      </q-expansion-item>
    </div>
  </transition>
</template>

<script>
import srcsetMixin from 'mixins/srcsetMixin'

export default {
  name: 'BaseLeg',
  mixins: [
    srcsetMixin
  ],
  props: {
    aircraft: {
      type: Object,
      required: true
    },
    company: {
      type: Object,
      required: true
    },
    price: {
      type: Number
    },
    localizedDurations: {
      type: Array
    },
    fallbackImageName: {
      type: String,
      default () {
        return 'private_jet.jpg'
      }
    },
    isEstimatedPrice: {
      type: Boolean,
      default () {
        return true
      }
    },
    hasStops: {
      type: Boolean,
      default () {
        return false
      }
    },
    estimatedCarbonFare: {
      type: Number,
      default () {
        return null
      }
    }
  },
  computed: {
    hasAircraftImage () {
      return this.aircraft.pictures.length > 0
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

<style lang="stylus" scoped>@require '../css/app.styl';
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
