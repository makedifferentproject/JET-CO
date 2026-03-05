<template>

<div>

  <q-btn
    round
    color="primary"
    text-color="jc-black"
    :icon="'send'"
    :label="$t('label.book_link')"
    @click="confirm = true"
    :ripple="true"
    :value="tourLink"
    class="booking-btn-circle"
  />

  <q-dialog v-model="confirm" persistent>
      <q-card>
        <q-card-section class="row items-center">
          <q-avatar icon="open_in_new" color="primary" text-color="black" />
          <span class="q-ml-sm" v-html="displayText()"></span>
        </q-card-section>

        <q-card-actions align="right">
          <q-btn flat :label="$t('label.stay')" color="primary" text-color="black" v-close-popup />
          <q-btn :label="$t('label.continue')" color="primary" text-color="black" v-close-popup @click="openLink" />
        </q-card-actions>
      </q-card>
    </q-dialog>
</div>

</template>

<script>

export default {
  name: 'FlightSearchResultBookingBtn',
  props: {
    tourLink: {
      type: String
    },
    ownerWebsite: {
      type: String
    },
    text: {
      type: Object
    }
  },
  data () {
    return {
      chosen: false,
      confirm: false
    }
  },
  methods: {
    openLink () {
      if (this.tourLink != null) {
        window.open(this.tourLink, '_blank')
      } else if (this.ownerWebsite != null) {
        window.open(this.ownerWebsite, '_blank')
      }
    },
    displayText () {
      if (this.text != null) {

        // console.log(this.$i18n);
        // // console.log(this.i18n);

        let locale = this.$i18n.locale.slice(0, 2)
        if (this.text[locale]) {
          return this.text[locale].content
        }
      }
      return this.$t('notify.redirect')
    }
  }
}
</script>

<style lang="stylus" scoped>@require '../../css/app.styl';

  .booking-btn-circle {
    border-radius: 20px;
    padding:0 1rem;
    width:100%;
  }

</style>
