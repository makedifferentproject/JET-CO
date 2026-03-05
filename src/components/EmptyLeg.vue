<template>
  <transition
    appear
    enter-active-class="animated fadeInUp"
    leave-active-class="animated fadeOut"
  >
    <div class="bg-white shadow-2 empty-leg-item">

      <div class="row items-center">

        <!-- Mobile first line -->
        <div class="col-12 col-md-4">
          <div class="row items-center">

            <!-- Aircraft image -->
            <div class="col-4 relative-position">
              <div
                class="aircraft-more-details-icon text-uppercase"
                @click="showDetails = !showDetails"
              >
                <q-icon name="'search'" />
              </div>
              <q-img
                :src="
                  !hasAircraftImage
                    ? `/statics/${fallbackImageName}`
                    : $store.state.baseAssetUrl + leg.aircraft.pictures[0].imageName
                "
                :alt="leg.aircraft.model.modelFullName"
                :srcset="hasAircraftImage ? getSrcset(leg.aircraft.pictures[0]) : ''"
                class="img-aircraft cursor-pointer"
                :ratio="16 / 9"
                sizes="40vw"
                @click="showDetails = !showDetails"
              >
              </q-img>
            </div>
            <!-- END Aircraft image -->

            <!-- Airport start / arrival -->
            <div class="col-8">
              <div class="row justify-between">

                <div class="col q-pl-md">
                  <div class="row">
                    <q-img
                      src="/statics/from.svg"
                      class="airport-icon col-2 img-contain"
                    />
                    <my-reservation-airport
                      class="col q-pl-md"
                      :airport="leg.airportStart"
                    />
                  </div>
                </div>

                <div class="self-center col-shrink q-px-xs">
                  <!-- <q-img src="/statics/arrow_route_forward.svg" class="jc-img" /> -->
                  <div class="jc-separator q-mt-none q-mx-sm col-1"></div>
                </div>

                <div class="col q-pr-md">
                  <div class="row">
                    <q-img
                      src="/statics/to.svg"
                      class="airport-icon col-2 img-contain"
                    />
                    <my-reservation-airport
                      class="col q-pl-md"
                      :airport="leg.airportArrival"
                    />
                  </div>
                </div>

              </div>
            </div>
            <!-- END Airport start / arrival -->

          </div>
        </div>
        <!-- END mobile first line -->

        <!-- Mobile 2nd line -->
        <div class="col-12 col-md-8 empty-leg-second-line">
          <div class="row">

            <div class="col-7 empty-leg-info">
              <div class="row items-center">

                <div class="col-12 col-md-6">
                  <div class="text-uppercase text-bold">
                    {{ leg.aircraft.model.modelFullName }}
                    - {{ leg.aircraft.registrationNumber }}
                  </div>
                  <div class="row justify-start items-center">
                    <div class="col q-pr-md">
                      <base-leg-logo-company :company="leg.ownedBy"></base-leg-logo-company>
                    </div>
                    <div class="col-shrink">
                      <span class="text-weight-bold">{{ leg.aircraft.seatsAvailable }}</span>
                    </div>
                    <div class="col">
                      <q-img
                        src="/statics/seats.svg"
                        class="empty-leg-seats"
                        style=""
                        contain
                      />
                    </div>
                  </div>
                </div>

                <empty-leg-dates
                  :dateLegTranslated="leg.dateLegTranslated"
                  class="col-12 col-md-6"
                ></empty-leg-dates>

              </div>
            </div>

            <div class="col-5 empty-leg-price">
              <div class="row items-center">
                <div class="col-12 col-md-6">
                  <base-leg-price
                    :price="leg.estimatedFare"
                    :isEstimatedPrice="false"
                  ></base-leg-price>
                </div>
                <div class="col-12 col-md-6">
                  <div class="row empty-leg-price-btn q-px-xs">
                    <slot name="reserve-btn">

                      <empty-legs-reserve-btn
                        :leg="leg"
                        @reserve="$emit('reserve', leg.id)"
                      ></empty-legs-reserve-btn>

                    </slot>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <!-- END Mobile 2nd line -->

      </div>

      <q-expansion-item
        v-model="showDetails"
        header-style="display:none"
        class="col-12 bg-grey-2"
      >
        <div class="q-py-lg jc-aircraft-details">
          <base-aircraft-details
            :aircraft="leg.aircraft"
            :company="leg.ownedBy"
          ></base-aircraft-details>
        </div>
      </q-expansion-item>
    </div>
  </transition>
</template>

<script>
import srcsetMixin from 'mixins/srcsetMixin'
import EmptyLegDates from 'components/EmptyLegDates'
import EmptyLegsReserveBtn from 'components/EmptyLegsReserveBtn'
import MyReservationAirport from 'components/MyReservationAirport'

export default {
  name: 'EmptyLeg',
  data () {
    return {
      showDetails: false
    }
  },
  components: {
    EmptyLegDates,
    EmptyLegsReserveBtn,
    MyReservationAirport
  },
  mixins: [
    srcsetMixin
  ],
  props: {
    leg: {
      type: Object,
      required: true
    },
    fallbackImageName: {
      type: String,
      default () {
        return 'private_jet.jpg'
      }
    }
  },
  computed: {
    hasAircraftImage () {
      return this.leg.aircraft.pictures.length > 0
    }
  }
}
</script>
<style lang="stylus" scoped>
.empty-leg-price {
  .empty-leg-price-btn {
    justify-content: center;
  }

  .jc-price.q-gutter-sm {
    margin-top: 0;
    margin-bottom: 14px;
    justify-content: center;

    .text-h5 {
      font-size: 1.4rem;
    }

    @media screen and (min-width: $breakpoint-sm) {
      margin-bottom: 0;
    }
  }
}

.empty-leg-info, .empty-leg-price {
  padding: 8px 8px 14px;

  @media screen and (min-width: $breakpoint-xs) {
    padding: 14px 14px;
  }

  @media screen and (min-width: $breakpoint-sm) {
    padding: 0 0;
  }
}

.empty-leg-item .jc-company-logo {
  max-height: 25px;
  margin: 6px 0;

  @media screen and (min-width: $breakpoint-sm) {
    // max-height 25px
    margin: 5px 0;
  }
}

.empty-leg-second-line > .row {
  align-items: flex-end;

  @media screen and (min-width: $breakpoint-sm) {
    align-items: center;
  }
}

.jc-separator {
  height: 42px;
  width: 1px;
  background: #ddd;
}

.empty-leg-seats {
  width: 14px;
  margin-top: -3px;
  margin-left: 4px;
}
.jc-aircraft-details {
  box-shadow: inset 0px 3px 3px rgba(0, 0, 0, 0.1);
}
</style>

<style>
.img-contain img{
  object-fit: contain !important;
}
</style>
