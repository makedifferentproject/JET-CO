<template>
  <q-toggle
    :value="value"
    :label="label"
    :class="error ? 'text-negative' : ''"
    @input="$emit('input', $event)"
    @update:model-value="$emit('input', $event)"
  >
    <slot />
  </q-toggle>
</template>

<script>
export default {
  name: 'BaseToggle',
  props: {
    value: {
      type: Boolean,
      required: true
    },
    label: {
      type: String
    },
    error: {
      type: Boolean
    }
  }
}
</script>

<style lang="stylus" scoped>@require '../css/app.styl';
.error {
  font-size: 12px;
}
</style>
