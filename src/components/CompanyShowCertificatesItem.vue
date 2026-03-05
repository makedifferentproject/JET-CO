<template>
  <div
    @click="open"
    class="bg-white relative-position cursor-pointer flex items-center wrapper"
  >
    <div class="flex q-gutter-x-md items-center no-wrap q-px-md">
      <q-icon name="img:/statics/icon_pdf.svg" class="icon" />
      <div>{{ label }}</div>
    </div>
  </div>
</template>

<script>
import { openURL } from 'quasar'

export default {
  name: 'CompanyShowCertificatesItem',
  props: {
    label: {
      type: String,
      required: true
    },
    link: {
      type: String,
      required: true
    }
  },
  methods: {
    open () {
      openURL(process.env.PDF_URL + this.link)
    }
  }
}
</script>

<style lang="stylus" scoped>@require '../css/app.styl';
.wrapper
  box-shadow 0px 4px 4px rgba(0, 0, 0, 0.25)
  border-radius 24.5px
  width 212px
  height 55px

  .icon
    font-size 34px
</style>
