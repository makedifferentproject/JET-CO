<template>
  <q-btn
    outline
    @click="$emit('expand')"
    round
    size="sm"
    :icon="isExpanded ? 'keyboard_arrow_up' : 'keyboard_arrow_down'"
  />
</template>

<script>
export default {
  name: 'MyReservationListItemExpandBtn',
  props: {
    isExpanded: {
      type: Boolean,
      required: true
    }
  }
}
</script>
