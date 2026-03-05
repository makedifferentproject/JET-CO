<template>
  <div
    class="jc-reserve-action row items-center cursor-pointer non-selectable"
    @click="update(!aircraftResult.isRequested)"
  >
    <div class="q-mt-none text-uppercase">
      {{ $t("actions.select") }}
    </div>
    <q-field
      :value="aircraftResult.isRequested"
      borderless
      class="q-my-none"
      :dense="$q.screen.lt.md ? true : false"
    >
      <template v-slot:control>
        <q-btn
          round
          color="positive"
          :icon="aircraftResult.isRequested ? 'check' : ''"
          :outline="!aircraftResult.isRequested"
          unelevated
          :size="$q.screen.lt.sm ? 'xs' : 'sm'"
          @click.prevent
          :ripple="false"
          :value="aircraftResult.isRequested"
          class="reserve-btn-circle"
        />
      </template>
    </q-field>
  </div>
</template>

<script>
export default {
  name: 'FlightSearchResultReserveBtn',
  props: {
    aircraftResult: {
      type: Object,
      required: true
    }
  },
  data () {
    return {
      chosen: false
    }
  },
  methods: {
    update (value) {
      let { isRequested, ...payload } = Object.assign({}, this.aircraftResult)
      payload.isRequested = value
      this.$store.commit('flightSearch/updateAircraftResult', payload)
    }
  }
}
</script>

<style lang="stylus" scoped>@require '../css/app.styl';
.jc-reserve-action {
  border-radius: 25px;
  background: $grey-2;
  padding: 0 4px;

  // margin-top -8px
  > * {
    margin-left: 4px;

    @media screen and (min-width: $breakpoint-xs) {
      margin-left: 8px;
    }
  }

  @media screen and (min-width: $breakpoint-xs) {
    padding: 0 14px;
  }

  @media screen and (max-width: $breakpoint-xs) {
    font-size: 0.7rem;
  }

  .reserve-btn-circle {
    border-width: 2px;
  }

  :deep(.q-field__native) {
    padding: 0;
  }
}
</style>
