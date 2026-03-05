<template>
  <div class="col">
    <p class="q-mb-none" :class="[{'text-right': isStart}]">
    <q-icon :name="icon" size="1.3rem" />
    </p>
    <p class="q-mb-none jc-airport ellipsis" :class="[{'text-right': isStart}]">
      {{ label }}
    </p>
  </div>
</template>

<script>
export default {
  name: 'FlightSearchResultSummaryAirportsItem',
  props: {
    label: {
      type: String,
      required: true
    },
    icon: {
      type: String,
      required: true
    },
    isStart: {
      type: Boolean,
      default () {
        return true
      }
    }
  }
}
</script>

<style lang="stylus" scoped>@require '../css/app.styl';
</style>
