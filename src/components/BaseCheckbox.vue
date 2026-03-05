<template>
  <q-checkbox
    v-model="_value"
    color="primary"
    :label="label"
    :dense="dense"
    @input="$emit('input', $event)"
    @update:model-value="$emit('input', $event)"
  />
</template>

<script>
export default {
  name: 'BaseCheckbox',
  data(){
    return {
      _value: this.value
    }
  },
  props: {
    dense: {
      type: Boolean,
      default: false
    },
    label: {
      type: String,
      required: true
    },
    value: {
      type: Boolean,
      required: true
    }
  }
}
</script>
