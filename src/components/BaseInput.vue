<template>
  <q-input
    :value="value"
    @input="$emit('input', $event)"
    @update:model-value="$emit('input', $event)"
    :error="error"
    no-error-icon
    bottom-slots
    color="black"
    :clearable="clearable"
    hide-bottom-space
    :label="label"
    :type="type"
    :hint="hint"
    :inputmode="inputmode"
    :readonly="readonly"
  >
    <template v-slot:error>
      <slot name="error"></slot>
    </template>
    <template
      v-slot:prepend
      v-if="$slots.prepend"
    >
      <slot name="prepend"></slot>
    </template>
    <template v-slot:append>
      <slot name="append"></slot>
    </template>
  </q-input>
</template>

<script>
export default {
  props: {
    clearable: {
      type: Boolean,
      default () {
        return false
      }
    },
    error: {
      type: Boolean
    },
    hint: {
      type: String
    },
    label: {
      type: String
    },
    type: {
      type: String,
      default () {
        return 'text'
      }
    },
    value: {
      required: true
    },
    inputmode: {
      type: String
    },
    readonly: {
      type: Boolean,
      default: false
    }
  }
}
</script>
