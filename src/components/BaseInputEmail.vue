<template>
  <q-input
    :value="email"
    :label="$t('label.email')"
    ref="email"
    type="email"
    :debounce="mustBeUnique ? 500 : 0"
    :rules="[myRules]"
    :error="hasErrorFromApi('email')"
    :error-message="getErrorFromApi('email')"
    @input="$emit('input', $event)"
    @update:model-value="$emit('input', $event)"
    :readonly="readonly"
    no-error-icon
    color="black"
  >
    <template v-slot:append>
      <q-icon name="mail" />
    </template>
  </q-input>
</template>

<script>
import errorsApiMixin from 'mixins/errorsApiMixin.js'
import validateField from 'mixins/validateFieldMixin'


export default {
  name: 'BaseInputEmail',
  props: {
    email: {
      type: String,
      required: true
    },
    mustBeUnique: {
      type: Boolean,
      default () {
        return false
      }
    },
    readonly: {
      type: Boolean,
      default () {
        return false
      }
    }
  },
  mixins: [
    errorsApiMixin,
    validateField
  ],
  methods: {
    myRules (val) {
      if (!val) {
        return this.$t('validators.required')
      }

      if (this.mustBeUnique) {
        return new Promise((resolve, reject) => {
          this.$axios.get(`/api/clients?email=${val}`)
            .then(r => {
              resolve(r.data['hydra:member'].length === 0 || this.$t('validators.unique'))
            })
            .catch(e => {
              reject()
            })
        })
      }

      return true
    }
  }
}
</script>

<style>
</style>
