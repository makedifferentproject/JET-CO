<template>
  <div>
    <div class="jc-text text-caption text-grey-14">
      {{ $t("label.dateDeparture") }}
    </div>
    <div class="jc-text text-weight-bold text-caption">
      {{date}}
    </div>
  </div>
</template>

<script>
export default {
  name: 'MyReservationListItemDateLeg',
  props: {
    translatedDates: {
      type: Object,
      required: true
    }
  },
  computed: {
    date () {
      return this.translatedDates[this.$i18n.locale]
    }
  }
}
</script>

<style scoped lang="stylus">@require '../css/app.styl';
.jc-text
  @media screen and (max-width: $breakpoint-xs)
    font-size 0.7rem
</style>
