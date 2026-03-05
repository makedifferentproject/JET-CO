<template>
  <div class="jc-price row q-gutter-sm items-center">
    <div class="q-mt-none text-weight-bold text-h5" style="line-height:1.2rem">{{ priceFormatted }}</div>
    <div class="q-mt-none text-caption text-grey" v-if="isEstimatedPrice">
      {{ $t("label.estimated_price") }}
    </div>
  </div>
</template>

<script>
export default {
  name: 'BaseLegPrice',
  props: {
    price: {
      type: Number,
      required: true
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
    priceFormatted () {
      return this.$n(this.priceConverted, 'currency', this.$store.state.currency.current)
    }
  }
}
</script>

<style scoped lang="stylus">@require '../css/app.styl';
.jc-price
  .text-h5
    letter-spacing 1px
    @media screen and (max-width: $breakpoint-xs)
      font-size 1rem
  .text-caption
    font-size .6rem

</style>
