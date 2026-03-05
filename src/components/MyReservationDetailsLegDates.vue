<template>
  <div class="row justify-center q-my-sm text-center items-center">
    <base-leg-duration
      class="q-mt-none gt-xs col-shrink q-mx-xs"
      v-if="localizedDuration"
      :label="localizedDuration[$i18n.locale]"
    ></base-leg-duration>
    <div class="q-mt-none col q-mx-xs">
      <div class="text-caption text-grey-8">
        {{ $t("label.dateDeparture") }}
      </div>
      <div class="text-caption">
        {{ dateDeparture }}
      </div>
    </div>
    <div class="q-mt-none col q-mx-xs" v-if="dateArrival">
      <div class="text-caption text-grey-8">{{ $t("label.dateArrival") }}</div>
      <div class="text-caption">
        {{ dateArrival }}
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'MyReservationDetailsLegDates',
  props: {
    dateDeparture: {
      type: String,
      required: true
    },
    dateArrival: {
      type: String
    },
    localizedDuration: {
      type: Object
    }
  }
}
</script>

<style>
</style>
