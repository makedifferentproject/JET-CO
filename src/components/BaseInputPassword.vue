<template>
  <q-input
    :value="password"
    ref="password"
    no-error-icon
    :type="isPwd ? 'password' : 'text'"
    :label="label"
    :rules="rules"
    color="black"
    @input="$emit('input', $event)"
    @update:model-value="$emit('input', $event)"
    :dense="dense"
  >
    <template
      v-slot:append
      v-if="showToggle"
    >
      <q-icon
        :name="isPwd ? 'visibility_off' : 'visibility'"
        class="cursor-pointer"
        @click="setIsPwd"
      />
    </template>
  </q-input>
</template>

<script>
import validateFieldMixin from 'mixins/validateFieldMixin'
export default {
  name: 'BaseInputPassword',
  props: {
    password: {
      type: String,
      required: true
    },
    rules: {
      type: Array,
      default () {
        return []
      }
    },
    showToggle: {
      type: Boolean,
      default () {
        return true
      }
    },
    isPwdProp: {
      type: Boolean,
      default () {
        return null
      }
    },
    label: {
      type: String,
      default () {
        return this.$t('label.password')
      }
    },
    dense: {
      type: Boolean,
      default () {
        return false
      }
    }
  },
  data () {
    return {
      isPwdLocal: true
    }
  },
  computed: {
    isPwd () {
      return this.isPwdProp !== null ? this.isPwdProp : this.isPwdLocal
    }
  },
  mixins: [
    validateFieldMixin
  ],
  methods: {
    setIsPwd () {
      if (this.isPwdProp !== null) {
        this.$emit('togglePwd', !this.isPwdProp)
      } else {
        this.isPwdLocal = !this.isPwdLocal
      }
    }
  }
}
</script>

<style>
</style>
