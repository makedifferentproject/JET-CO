<template>
  <div class="q-pt-lg q-pb-xl q-px-lg wrapper" style="height:100%">
    <div class="contentWrapper">
      <show-page-title :label="$t('label.informations')" class="title" />
      <div>
        <div v-html="profile"></div>
      </div>
    </div>
  </div>
</template>

<script>
import ShowPageTitle from 'components/ShowPageTitle'

export default {
  name: 'CompanyShowInfoProfile',
  data () {
    return {}
  },
  components: {
    ShowPageTitle
  },
  props: {
    profile: {
      type: String,
      required: true
    }
  }
}
</script>

<style lang="stylus" scoped>@require '../css/app.styl';
.wrapper
  background #F9F9F9
  .contentWrapper
    margin-left 8.3333%

  @media screen and (max-width: $breakpoint-xs)
    .contentWrapper
      margin-left 0
    .title
      text-align center
</style>
