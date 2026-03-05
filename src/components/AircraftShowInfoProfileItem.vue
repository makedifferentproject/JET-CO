<template>
  <div class="flex justify-between items-center q-gutter-x-sm">
    <div>{{ label }}:</div>
    <div class="text-weight-bold">{{ value }}</div>
  </div>
</template>

<script>
export default {
  name: 'AircraftShowInfoProfileItem',
  props: {
    label: {
      type: String,
      required: true
    },
    value: {
      type: [String, Number],
      required: true
    }
  }
}
</script>
