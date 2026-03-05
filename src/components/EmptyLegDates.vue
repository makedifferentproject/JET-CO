<template>
  <div>
    <div
      class="row"
      v-if="!dateLeg"
    >
      <div class="col-6">
        <div class="jc-text-muted text-uppercase">{{ $t("label.reservation_possible_from") }}</div>
        {{ startReservationDate }}
      </div>
      <div class="col-6">
        <div class="jc-text-muted text-uppercase">{{ $t("label.reservation_possible_to") }}</div>
        {{ endReservationDate }}
      </div>
    </div>
    <div
      class="row"
      v-else
    >
      <div class="col-12">
        <div class="jc-text-muted text-uppercase">{{ $t("label.departure_at") }}</div>
        {{ dateLeg }}
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'EmptyLegDates',
  props: {
    dateLegTranslated: {
      type: Object,
      required: true
    }
  },
  computed: {
    endReservationDate () {
      return this.dateLegTranslated['endReservationDate'][this.$i18n.locale]
    },
    startReservationDate () {
      return this.dateLegTranslated['startReservationDate'][this.$i18n.locale]
    },
    dateLeg () {
      return this.dateLegTranslated['dateLeg'] !== null ? this.dateLegTranslated['dateLeg'][this.$i18n.locale] : null
    }
  }
}
</script>
