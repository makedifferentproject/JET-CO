<template>
  <form>
    <p
      class="text-negative"
      v-if="isDenied"
    >
      {{isDenied}}
    </p>

    <base-input
      :value="v$.form.username.$model"
      v-model="v$.form.username.$model"
      :label="$t('label.email')"
      :error="v$.form.username.$dirty && v$.form.username.$invalid"
      @input="setValue('username', $event.trim())"
      @update:model-value="setValue('username', $event.trim())"
      type="email"
    >
      <template v-slot:error>
        <div v-if="!v$.form.username.required">{{$t('validators.required')}}</div>
      </template>
      <template #append>
        <q-icon name="mail" />
      </template>
    </base-input>

    <base-input
      :value="v$.form.password.$model"
      v-model="v$.form.password.$model"
      :error="v$.form.password.$dirty && v$.form.password.$invalid"
      :label="$t('label.password')"
      @input="setValue('password', $event)"
      @update:model-value="setValue('password', $event)"
      :type="typePasswordInput"
      class="q-mt-md"
    >
      <template #error>
        <div v-if="!v$.form.password.required">{{$t('validators.required')}}</div>
      </template>
      <template #append>
        <q-icon
          :name="typePasswordInput === 'password' ? 'visibility_off' : 'visibility'"
          class="cursor-pointer"
          @click="setTypePasswordInput"
        />
      </template>
    </base-input>

    <div class="row items-center q-mt-md">
      <q-btn
        :loading="isLoading"
        :label="$t('actions.logIn')"
        color="primary"
        text-color="jc-black"
        class="full-width q-mt-md col"
        type="submit"
        @click.prevent="submit"
        rounded
        unelevated
      />
      <slot name="action" />
    </div>

    <user-password-reset></user-password-reset>

  </form>
</template>

<script>
import BaseInput from './BaseInput.vue'
import useVuelidate from '@vuelidate/core'
import { required } from '@vuelidate/validators'
import UserPasswordReset from 'components/UserPasswordReset'
import validatorMigrationMixin from 'mixins/validatorMigrationMixin'

export default {
  name: 'UserLoginForm',
  mixins: [
    validatorMigrationMixin
  ],
  components: {
    UserPasswordReset,
    BaseInput
  },
  props: {
    isLoading: {
      type: Boolean,
      default: false
    },
    isDenied: {
      type: String
    }
  },
  setup(){
    return {
      v$: useVuelidate()
    }
  },
  data () {
    return {
      form: {
        username: '',
        password: ''
      },
      typePasswordInput: 'password',
    }
  },
  validations: {
    form: {
      username: {
        required
      },
      password: {
        required
      }
    }
  },
  computed: {
    // v$(){
    //   return useVuelidate(this.$options.validations, this);
    // },
    payload () {
      return this.form
    }
  },

  methods: {
    submit () {
      // console.log("EMIT LOGIN")
      this.v$.$touch()

      if (this.v$.$invalid) {
        // console.log('invalid vuelidate')
      } else {
        // console.log('valid')
        this.$emit('submit-login', this.payload)
      }
    },
    setTypePasswordInput () {
      this.typePasswordInput = this.typePasswordInput === 'password' ? 'text' : 'password'
    }
  }

}
</script>
