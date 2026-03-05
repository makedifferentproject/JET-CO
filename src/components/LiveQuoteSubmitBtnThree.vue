<template>
  <div>
    <q-btn
      class="text-weight-bold text-h6 ltsp-md btn"
      rounded
      dense
      color="primary"
      text-color="jc-black"
      :label="$t('actions.search')"
      @click.prevent="submit"
      type="submit"
      unelevated
    />
  </div>
</template>

<script>
export default {
  name: 'LiveQuoteSubmitBtnThree',
  computed: {
    typeFlight () {
      return this.$store.state.flightSearch.currentTab
    }
  },
  methods: {
    submit () {
      this.$store.commit('mutate', {
        property: 'flightSearch.errors.' + this.typeFlight,
        value: false
      }, {
        root: true
      })

      this.$bus.emit('validate_fields', {
        property: 'flightSearch.errors.' + this.typeFlight,
        refs: ['appfield', 'dateInput', 'timeInput']
      })

      if (this.$store.state.flightSearch.errors[this.typeFlight]) {
        // console.log('invalid')
        this.$bus.emit('notifyError', this.$t('notify.the_form_is_not_valid'))
      } else {
        // console.log('valid')
        this.$emit('submit')
      }
    }

  }
}
</script>

<style lang="stylus" scoped>@require '../css/app.styl';
.btn {
  width: 280px;
  max-width: 100%;
}
</style>
