<template>
  <div>
    <my-reservation-details-ticket :reservation="reservation"></my-reservation-details-ticket>

    <div class="q-mt-md shadow-2 bg-white">
      <div class="row q-mb-sm">
        <div class="col-5 col-md-6">
          <my-reservation-details-image-aircraft :aircraft="reservation.aircraft"></my-reservation-details-image-aircraft>
        </div>

        <div class="col q-px-md row column q-pb-md">
          <div class="row justify-between">
            <div>
              <q-img
                v-if="reservation.ownedBy.logo"
                :src="
                  $store.state.baseAssetUrl + reservation.ownedBy.logo.imageName
                "
                style="max-width:170px"
                class="jc-company-logo q-mt-xs q-mb-xs"
                :alt="reservation.ownedBy.name"
              />
            </div>
            <div class="gt-sm q-mt-xs">
              <my-reservation-details-ticket-status
                :reservation="reservation"
                class="text-caption"
              ></my-reservation-details-ticket-status>
            </div>
          </div>

          <div class="text-weight-bold text-uppercase ltsp-sm text-caption">
            {{ reservation.aircraft.model.modelFullName }}
          </div>
          <br>
          <my-reservation-details-ticket-fare :reservation="reservation"></my-reservation-details-ticket-fare>
          <q-space />
          <div class="row items-center q-mt-sm justify-between gt-sm">
            <my-reservation-details-services-aircraft :aircraft="reservation.aircraft"></my-reservation-details-services-aircraft>
            <my-reservation-type-flight :label="$t('typeFlight.' + reservation.typeFlight)" />
          </div>
        </div>
      </div>
      <div class="row justify-center">
        <my-reservation-details-services-aircraft
          :aircraft="reservation.aircraft"
          class="lt-md"
        ></my-reservation-details-services-aircraft>
      </div>

      <div
        class="row lt-md items-center justify-between q-col-gutter-sm q-mb-sm q-mr-xs"
        :class="reservation.status === 'Pending' ? 'column' : ''"
      >
        <my-reservation-type-flight
          :label="$t('typeFlight.' + reservation.typeFlight)"
          class="col row justify-center"
        />

        <my-reservation-details-ticket-status
          class="col"
          :reservation="reservation"
        ></my-reservation-details-ticket-status>
      </div>

      <div class="q-my-md q-px-sm row column items-center">
        <my-reservation-details-leg
          v-for="(leg, index) in reservation.legs"
          :key="leg.id"
          :leg="leg"
          :index="index + 1"
          class="q-my-sm"
        >
        </my-reservation-details-leg>
      </div>

      <div class="q-py-lg q-px-md bg-grey-2 q-ml-none">
        <base-aircraft-details
          :aircraft="reservation.aircraft"
          :company="reservation.ownedBy"
          :estimatedCarbonFare="reservation.estimatedCarbonFare"
        ></base-aircraft-details>
      </div>
    </div>
  </div>
</template>

<script>
import MyReservationDetailsLeg from './MyReservationDetailsLeg'
import MyReservationDetailsImageAircraft from 'components/MyReservationDetailsImageAircraft'
import MyReservationDetailsServicesAircraft from './MyReservationDetailsServicesAircraft'
import MyReservationDetailsTicket from 'components/MyReservationDetailsTicket'
import MyReservationDetailsTicketFare from './MyReservationDetailsTicketFare'
import MyReservationDetailsTicketStatus from './MyReservationDetailsTicketStatus'
import MyReservationTypeFlight from './MyReservationTypeFlight'

export default {
  name: 'MyReservationDetails',
  components: {
    MyReservationDetailsImageAircraft,
    MyReservationDetailsLeg,
    MyReservationDetailsServicesAircraft,
    MyReservationDetailsTicket,
    MyReservationDetailsTicketFare,
    MyReservationDetailsTicketStatus,
    MyReservationTypeFlight
  },
  props: {
    reservation: {
      type: Object,
      required: true
    }
  }
}
</script>
