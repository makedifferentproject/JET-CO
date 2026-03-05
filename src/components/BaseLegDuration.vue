<template>
  <q-badge
    align="bottom"
    color="grey-2"
    text-color="jc-black"
    class="q-px-sm q-py-xs jc-badge"
  >
    <q-icon name="access_time" color="jc-black" class="q-mr-xs" />
    <span class="text-uppercase">{{ label }}</span>
  </q-badge>
</template>

<script>
export default {
  name: 'BaseLegDuration',
  props: {
    label: {
      type: String,
      required: true
    }
  }
}
</script>

<style>
</style>
