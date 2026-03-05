<template>
  <div class="row q-col-gutter-md jc-header">
    <div class="col-md-3 jc-type-flight-container q-pt-none">
      <my-reservation-type-flight
        :label="$t('typeFlight.' + reservation.typeFlight)"
        class=" q-mt-md"
      />
    </div>
    <div class="jc-date-leg-container q-pt-none col col-md-3 col-lg-2 offset-md-1">
      <my-reservation-list-item-date-leg
        :translatedDates="legs[0].dateLegTranslated"
        class=" q-mt-md"
      ></my-reservation-list-item-date-leg>
    </div>

    <div class=" jc-legs-container col-12 col-md-5 col-lg-6 row q-pb-xs no-wrap">
      <div class="row justify-center items-start jc-expand-btn-container col-shrink q-mt-sm">
        <my-reservation-list-item-expand-btn
          class=""
          v-if="reservation.typeFlight === 'multiple_destinations'"
          @expand="isExpanded = !isExpanded"
          :isExpanded="isExpanded"
        ></my-reservation-list-item-expand-btn>
      </div>
      <div class="col col-md-7 col-lg-6 row column jc-legs q-pb-sm">
        <my-reservation-list-item-airport-container :leg="legs[0]">
        </my-reservation-list-item-airport-container>
        <div v-if="
            reservation.typeFlight === 'multiple_destinations' &&
              legs.length > 1
          ">
          <q-expansion-item
            v-model="isExpanded"
            header-style="display:none"
            class="col-12"
          >
            <my-reservation-list-item-airport-container
              :leg="leg"
              v-for="leg in legs.slice(1)"
              :key="leg.id"
              class="q-my-sm"
            >
            </my-reservation-list-item-airport-container>
          </q-expansion-item>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import MyReservationListItemAirportContainer from 'components/MyReservationListItemAirportContainer'
import MyReservationListItemDateLeg from 'components/MyReservationListItemDateLeg'
import MyReservationListItemExpandBtn from 'components/MyReservationListItemExpandBtn'
import MyReservationTypeFlight from 'components/MyReservationTypeFlight'

export default {
  name: 'MyReservationListItemHeader',
  components: {
    MyReservationListItemAirportContainer,
    MyReservationListItemDateLeg,
    MyReservationListItemExpandBtn,
    MyReservationTypeFlight
  },
  props: {
    reservation: {
      type: Object,
      required: true
    }
  },
  data () {
    return {
      isExpanded: false
    }
  },
  computed: {
    legs () {
      return this.reservation['@type'] === 'FlightSearch' ? this.reservation.legs : this.reservation.legs
    }
  }
}
</script>

<style scoped lang="stylus">@require '../css/app.styl';
.jc-header {
  background: none;

  .jc-legs {
    overflow-x: auto;
  }

  .jc-legs-container {
    @media screen and (max-width: $breakpoint-sm) {
      margin-top: 0.7rem;
    }

    .jc-expand-btn-container {
      width: 100px;

      @media screen and (min-width: $breakpoint-sm) {
        order: 1;
      }

      @media screen and (max-width: $breakpoint-xs) {
        width: 50px;
      }
    }

    .jc-leg + .jc-leg {
      margin-top: 0.5rem;
      margin-bottom: 0.5rem;
    }
  }

  .jc-date-leg-container {
    @media screen and (min-width: $breakpoint-sm) {
      order: 1;
    }
  }
}
</style>
