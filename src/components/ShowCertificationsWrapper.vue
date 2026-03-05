<template>
  <div>
    <show-page-title
      class="q-pb-sm title"
      :label="$t('label.certifications', certifications.length)"
    />
    <certifications :certifications="certifications"  class="q-px-sm  q-gutter-x-md q-gutter-y-sm certifications"/>
  </div>
</template>

<script>
import Certifications from 'components/Certifications'
import ShowPageTitle from 'components/ShowPageTitle'

export default {
  name: 'ShowCertificationsWrapper',
  data () {
    return {}
  },
  components: {
    Certifications,
    ShowPageTitle
  },
  props: {
    certifications: {
      type: Array,
      required: true,
      validator: function (value) {
        return value.length > 0
      }
    }
  }

}
</script>

<style lang="stylus" scoped>@require '../css/app.styl';
  @media screen and (max-width: $breakpoint-xs)
    .title
      text-align center
    .certifications
      justify-content center
</style>
