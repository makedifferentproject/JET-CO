<template>
  <div class="row q-col-gutter-md" :class="{'column': stack}">
    <base-input-password
      :password="password"
      class="col"
      @input="$emit('password', $event)"
      @update:model-value="$emit('password', $event)"
      :showToggle="false"
      :rules="rulesPassword"
      :isPwdProp="isPwd"
      :dense="stack"
    ></base-input-password>
    <base-input-password
      :password="passwordRepeated"
      class="col"
      @input="$emit('passwordRepeated', $event)"
      @update:model-value="$emit('passwordRepeated', $event)"
      :isPwdProp="isPwd"
      @togglePwd="isPwd = $event"
      :label="$t('label.confirmYourPassword')"
      :rules="[
        val =>
          sameAs(password, val) ||
          this.$t('validators.sameAsPassword')
      ]"
      :dense="stack"
    ></base-input-password>
  </div>
</template>

<script>
import validatorsMixin from 'mixins/validatorsMixin'
export default {
  name: 'BaseInputsPasswordsRepeated',
  mixins: [validatorsMixin],
  props: {
    password: {
      type: String,
      required: true
    },
    passwordRepeated: {
      type: String,
      required: true
    },
    rulesPassword: {
      type: Array,
      default () {
        return []
      }
    },
    stack: {
      type: Boolean,
      default () {
        return false
      }
    }
  },
  data () {
    return {
      isPwd: true
    }
  }
}
</script>

<style>
</style>
