<template>
  <div>
    <q-btn
      :label="$t('label.book_now')"
      rounded
      unelevated
      @click="$emit('reserve')"
      v-if="!leg.reserved"
      class="jc-btn full-width text-weight-bold"
      text-color="white"
    />
    <div v-else>
      {{ $t("reservationStatus." + leg.status_reservation) }}
    </div>
  </div>
</template>

<script>
export default {
  name: 'EmptyLegsReserveBtn',
  props: {
    leg: {
      type: Object,
      required: true
    }
  }
}
</script>

<style scoped lang="stylus">@require '../css/app.styl';
.jc-btn {
  background: #333;
}
</style>
