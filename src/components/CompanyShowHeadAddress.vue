<template>
  <div class="flex q-gutter-x-md items-center no-wrap">
    <q-icon
      name="img:/statics/compass.svg"
      class="icon"
    />

    <company-address :company="company" />

  </div>
</template>

<script>
import CompanyAddress from 'components/CompanyAddress'
export default {
  name: 'CompanyShowHeadAddress',
  components: {
    CompanyAddress
  },
  props: {
    company: {
      type: Object,
      required: true
    }
  }
}
</script>

<style lang="stylus" scoped>@require '../css/app.styl';
.icon {
  font-size: 18px;
}
</style>
