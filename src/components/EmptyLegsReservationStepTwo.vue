<template>
  <div>
    <p v-if="!hasEmptyLegDateLegFixed">{{ label }}</p>
    <base-input-date-time
      :model="form.reservationLeg.dateLeg"
      :labelDate="$t('label.dateDeparture')"
      :labelTime="$t('label.timeDeparture')"
      @input="updateReservation({property: 'reservationLeg.dateLeg', value: $event})"
      @update:model-value="updateReservation({property: 'reservationLeg.dateLeg', value: $event})"
      class="col-12 col-sm-6 col-md q-mb-xl"
      :greaterThan="hasEmptyLegDateLegFixed ? null : leg.startReservationDate"
      :lessThan="hasEmptyLegDateLegFixed ? null : leg.endReservationDate"
      :allowedDatesFn="allowedDatesFn"
      :readOnly="hasEmptyLegDateLegFixed"
      :disable="hasEmptyLegDateLegFixed"
    ></base-input-date-time>
    <base-input-num-passengers
      v-if="leg.aircraft.seatsAvailable > 1"
      class="col-12 col-sm-6 col-md"
      :numPassengers="form.reservationLeg.numPassengers"
      @input="updateReservation({property: 'reservationLeg.numPassengers', value: $event})"
      @update:model-value="updateReservation({property: 'reservationLeg.numPassengers', value: $event})"
      :max="leg.aircraft.seatsAvailable"
    ></base-input-num-passengers>

    <div class="col-12 col-sm-6 col-md q-my-md">
      <q-input
        @input="updateReservation({property: 'note', value: $event})"
        @update:model-value="updateReservation({property: 'note', value: $event})"
        :value="form.note"
        filled
        type="textarea"
        color="black"
        :label="$t('label.note')"
      />
    </div>
  </div>
</template>

<script>
import DateTiFyMixin from 'mixins/dateTiFyMixin'
// import { date } from 'quasar'

export default {
  name: 'EmptyLegsReservationStepTwo',
  mixins: [
    DateTiFyMixin
  ],
  props: {
    reservation: {
      type: Object,
      required: true
    }
  },
  computed: {
    form () {
      return this.$store.state.emptyLegs.order
    },
    leg () {
      return this.reservation.reservationLeg.emptyLeg
    },
    label () {
      let start = this.leg.startReservationDate
      let end = this.leg.endReservationDate
      return this.$t('label.choose_a_date_between', { start: start, end: end })
    },
    hasEmptyLegDateLegFixed () {
      return Boolean(this.reservation.reservationLeg.emptyLeg.dateLeg)
    }
  },
  methods: {
    allowedDatesFn (date) {
      let val = this.dateTiFy(date)
      return val >= this.dateTiFy(this.leg.startReservationDate) && val <= this.dateTiFy(this.leg.endReservationDate)
    },
    updateReservation (payload) {
      this.$store.commit('mutate', {
        property: 'emptyLegs.order.' + payload.property,
        value: payload.value
      }, {
        root: true
      })
    }
  },
  created () {
    // this.form.reservationLeg.emptyLeg = this.leg
    if (this.hasEmptyLegDateLegFixed) {
      this.updateReservation({
        property: 'reservationLeg.dateLeg', value: this.reservation.reservationLeg.emptyLeg.dateLeg
      })
    }
  }
}
</script>

<style>
</style>
