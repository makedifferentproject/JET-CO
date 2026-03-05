<template>
  <div class="items-center">
    <div v-if="priceGroup === 0 || category != 'Airline for group'">
      <div class="q-mt-none text-weight-bold text-h5" style="line-height:1.2rem">{{ priceFormatted }}</div>
      <div class="q-my-sm text-lowercase">{{ $t("label.per_seat") }}</div>
    </div>
    <div v-if="priceGroup !== 0 && category == 'Airline for group'">
      <div class="q-mt-none text-weight-bold text-h5" style="line-height:1.2rem">{{ priceGroupFormatted }}</div>
      <div class="q-my-sm text-lowercase">{{ $t("label.includes_seats", {nb: maxSeat}) }}</div>
    </div>

  </div>
</template>

<script>
export default {
  name: 'BaseLegPrice',
  props: {
    category: {
      type: String
    },
    maxSeat: {
      type: Number
    },
    price: {
      type: Number,
      required: true
    },
    priceGroup: {
      type: Number,
      default () {
        return 0
      }
    },
    isEstimatedPrice: {
      type: Boolean,
      default () {
        return true
      }
    }
  },
  computed: {
    priceConverted () {
      return this.$convertPriceTo(this.price, this.$store.state.currency.current)
    },
    priceGroupConverted () {
      return this.$convertPriceTo(this.priceGroup, this.$store.state.currency.current)
    },
    priceFormatted () {
      return this.$n(this.priceConverted, 'currency', this.$store.state.currency.current)
    },
    priceGroupFormatted () {
      return this.$n(this.priceGroupConverted, 'currency', this.$store.state.currency.current)
    }
  }
}
</script>

<style scoped lang="stylus">@require '../css/app.styl';@require '../../css/app.styl';
.jc-price
  .text-h5
    letter-spacing 1px
    @media screen and (max-width: $breakpoint-xs)
      font-size 1rem
  .text-caption
    font-size .6rem

</style>
