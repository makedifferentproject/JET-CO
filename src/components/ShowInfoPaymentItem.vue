<template>
  <div>
    <img
      v-if="payment.image"
      v-lazy="$store.state.baseAssetUrl + payment.image.imageName"
      :alt="payment.name"
      class="bg-white shadow-2 image"
    />
  </div>
</template>

<script>
export default {
  name: 'ShowInfoPaymentItem',
  data () {
    return {}
  },
  props: {
    payment: {
      type: Object,
      required: true
    }
  }
}
</script>

<style lang="stylus" scoped>@require '../css/app.styl';
.image
  height 45px
</style>
