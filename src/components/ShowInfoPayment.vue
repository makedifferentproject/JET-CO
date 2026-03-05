<template>
  <div class="q-pb-xl q-pt-lg q-px-lg wrapper"  style="height:100%">
    <show-page-title
      class="col-12 col-md-10 col-lg-8 q-pb-lg text-center"
      :label="$t('label.payment')"
    />
    <div class="flex justify-center q-gutter-sm">
      <show-info-payment-item
        v-for="payment in paymentModes"
        :key="payment['@id']"
        :payment="payment"
      />
    </div>
  </div>
</template>

<script>
import ShowInfoPaymentItem from 'components/ShowInfoPaymentItem'
import ShowPageTitle from 'components/ShowPageTitle'
export default {
  name: 'ShowInfoPayment',
  components: {
    ShowInfoPaymentItem,
    ShowPageTitle
  },
  props: {
    paymentModes: {
      type: Array,
      required: true,
      validator: function (value) {
        return value.length > 0
      }
    }
  }
}
</script>

<style module lang="stylus" scoped>@require '../css/app.styl';
.wrapper
  background #F9F9F9
</style>
