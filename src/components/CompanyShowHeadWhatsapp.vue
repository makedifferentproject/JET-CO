<template>
  <div
    class="flex q-gutter-x-md items-center no-wrap"
    @click="openWhatsappUrl"
  >
    <q-icon
      name="img:/statics/whatsapp_logo.svg"
      class="cursor-pointer icon"
    />
    <a
      :href="`tel:${whatsappPhone}`"
      class="text-black non-selectable cursor-pointer link"
    >{{ whatsappPhone }}</a>
  </div>
</template>

<script>
import { openURL } from 'quasar'
export default {
  name: 'CompanyShowHeadWhatsapp',
  props: {
    whatsappPhone: {
      type: String,
      required: true
    }
  },
  computed: {
    whatsappPhoneNumber () {
      if (!this.whatsappPhone) {
        return ''
      }
      // https://faq.whatsapp.com/en/general/26000030

      // remove any whitespace
      let r = this.whatsappPhone.replace(/ /g, '')
      // then remove the plus sign and any leading zero
      r = r.replace(/^\+(0+)?/, '')
      return r
    },
    whatsappUrl () {
      return 'https://wa.me/' + this.whatsappPhoneNumber
    }
  },
  methods: {
    openWhatsappUrl () {
      openURL(this.whatsappUrl)
    }
  }
}
</script>

<style lang="stylus" scoped>@require '../css/app.styl';
.icon {
  font-size: 22px;
}

.link {
  text-decoration: none;
}
</style>
