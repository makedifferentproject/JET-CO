<template>
  <q-page-sticky
    class="quote-request-float-action-btn z-top"
    :position="position"
    :offset="[18, 18]"
  >
    <transition
      appear
      mode="out-in"
      :enter-active-class="
        $q.screen.lt.sm ? 'animated fadeInLeft' : 'animated fadeInRight'
      "
      :leave-active-class="
        $q.screen.lt.sm ? 'animated zoomOutLeft' : 'animated zoomOutRight'
      "
    >
      <q-btn
        size="2.1rem"
        flat
        round
        :to="to"
        class="relative-position"
        :key="numRequestedAircrafts"
        v-if="$store.state.flightSearch.lastSearch && numRequestedAircrafts > 0"
      >
        <template>
          <div
            class="jc-text absolute-center text-center text-white full-width"
            v-html="$t('actions.send_confirmation_request')"
          ></div>
          <q-img
            basic
            src="/statics/badge.svg"
          />
        </template>
        <q-badge
          color="jc-yellow"
          text-color="jc-black"
          floating
        >{{
          numRequestedAircrafts
        }}</q-badge>
      </q-btn>
    </transition>
  </q-page-sticky>
</template>

<script>
export default {
  name: 'QuoteRequestFloatActionBtn',
  props: {
    to: {
      type: [String, Object],
      default: function () {
        return { name: 'live_quote_reserve' }
      }
    }
  },
  computed: {
    numRequestedAircrafts () {
      return this.$store.getters['flightSearch/getRequestedAircraftResults'].length
    },
    position () {
      // return this.$q.screen.lt.sm ? 'bottom-left' : 'bottom-right'
      return 'bottom-left'
    }
  }
}
</script>

<style lang="stylus" scoped>@require '../css/app.styl';
.quote-request-float-action-btn :deep(.jc-text) {
  font-size: 0.9rem;
  z-index: 1;
  line-height: 1em;

  .confirmation {
    font-size: 0.7em;
  }
}
</style>
