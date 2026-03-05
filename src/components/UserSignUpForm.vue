<template>
  <form>
    <div class="row q-col-gutter-md">
      <base-input
        :value="v$.form.firstName.$model"
        v-model="v$.form.firstName.$model"
        :label="$t('label.firstName')"
        :error="v$.form.firstName.$dirty && v$.form.firstName.$invalid"
        @input="setValue('firstName', $event)"
        @update:model-value="setValue('firstName', $event)"
        class="col"
      >
        <template v-slot:error>
          <div v-if="!v$.form.firstName.maxLength">{{$t('validators.less_than_characters', {limit: 180})}}</div>
        </template>

      </base-input>

      <base-input
        :value="v$.form.lastName.$model"
        v-model="v$.form.lastName.$model"
        :label="$t('label.lastName')"
        :error="v$.form.lastName.$dirty && v$.form.lastName.$invalid"
        @input="setValue('lastName', $event)"
        @update:model-value="setValue('lastName', $event)"
        class="col"
      >
        <template v-slot:error>
          <div v-if="!v$.form.lastName.maxLength">{{$t('validators.less_than_characters', {limit: 128})}}</div>
        </template>
      </base-input>

    </div>

    <base-input
      :value="v$.form.company.$model"
      v-model="v$.form.company.$model"
      :label="$t('label.company')"
      :error="v$.form.company.$dirty && v$.form.company.$invalid"
      @input="setValue('company', $event)"
      @update:model-value="setValue('company', $event)"
    >
      <template v-slot:error>
        <div v-if="!v$.form.company.maxLength">{{$t('validators.less_than_characters', {limit: 128})}}</div>
      </template>
    </base-input>
    <div class="q-my-md">
      <base-toggle
        :value="v$.form.isBroker.$model"
        v-model="v$.form.isBroker.$model"
        :label="$t('label.isBroker')"
        @input="setValue('isBroker', $event)"
        @update:model-value="setValue('isBroker', $event)"
      />
    </div>

    <base-input
      :value="v$.form.phoneNumber.$model"
      v-model="v$.form.phoneNumber.$model"
      :label="$t('label.phone')"
      :error="v$.form.phoneNumber.$dirty && v$.form.phoneNumber.$invalid"
      @input="setValue('phoneNumber', $event)"
      @update:model-value="setValue('phoneNumber', $event)"
      inputmode="tel"
    >
      <template v-slot:error>
        <div v-if="!v$.form.phoneNumber.required">{{$t('validators.required')}}</div>
        <!-- <div v-if="!v$.form.phoneNumber.maxLength">{{$t('validators.less_than_characters', {limit: 128})}}</div> -->
      </template>
      <template #prepend>
        <q-icon name="phone_iphone" />
      </template>
    </base-input>

    <base-input
      :value="v$.form.email.$model"
      v-model="v$.form.email.$model"
      :label="$t('label.email')"
      :error="(v$.form.email.$dirty && v$.form.email.$invalid) || 'email' in $store.state.errorsApi"
      @input="setValue('email', $event)"
      @update:model-value="setValue('email', $event)"
      type="email"
      inputmode="email"
    >
      <template v-slot:error>
        <div v-if="!v$.form.email.required">{{$t('validators.required')}}</div>
        <div v-if="$store.state.errorsApi.email">{{$store.state.errorsApi.email}}</div>
        <div v-if="!v$.form.email.email">{{$t('validators.email')}}</div>
      </template>
      <template #prepend>
        <q-icon name="mail" />
      </template>
    </base-input>

    <div class="row q-col-gutter-md">
      <base-input
        :value="v$.form.plainPassword.$model"
        v-model="v$.form.plainPassword.$model"
        :error="v$.form.plainPassword.$dirty && v$.form.plainPassword.$invalid"
        :label="$t('label.password')"
        @input="setValue('plainPassword', $event)"
        @update:model-value="setValue('plainPassword', $event)"
        class="col"
        :showToggleType="false"
        :type="typePasswordInput"
      >
        <template v-slot:error>
          <div v-if="!v$.form.plainPassword.required">{{$t('validators.required')}}</div>
        </template>
      </base-input>

      <base-input
        :value="v$.form.passwordRepeated.$model"
        v-model="v$.form.passwordRepeated.$model"
        :error="v$.form.passwordRepeated.$dirty && v$.form.passwordRepeated.$invalid"
        :label="$t('label.confirmYourPassword')"
        @input="setValue('passwordRepeated', $event)"
        @update:model-value="setValue('passwordRepeated', $event)"
        class="col"
        :type="typePasswordInput"
      >
        <template #error>
          <div v-if="!v$.form.passwordRepeated.sameAsPlainPassword">{{$t('validators.sameAsPassword')}}</div>
        </template>
        <template #append>
          <q-icon
            :name="typePasswordInput === 'password' ? 'visibility_off' : 'visibility'"
            class="cursor-pointer"
            @click="setTypePasswordInput"
          />
        </template>
      </base-input>
    </div>

    <div class="q-mt-md">
      <base-toggle
        :value="v$.accept.$model"
        v-model="v$.accept.$model"
        :error="v$.accept.$dirty && v$.accept.$invalid && !v$.accept.mustBeTrue"
      >
        {{$t('consent.i_accept')}}
        <a
          @click="openConsentDialog"
          :class="terms ? 'text-underline' : null"
        >{{$t('consent.conditions')}}</a>
        {{$t('consent.of_the_platform')}}
      </base-toggle>
      <user-sign-up-form-consent-dialog
        v-if="terms"
        :show="showConsentDialog"
        :terms="terms"
        @accept="accept = true"
      />
    </div>

    <div class="row items-center">
      <q-btn
        :loading="isLoading"
        :label="$t('actions.register')"
        color="primary"
        text-color="jc-black"
        class="full-width q-mt-md col"
        type="submit"
        @click.prevent="submit"
        rounded
        unelevated
      />
      <slot name="action"></slot>
    </div>
  </form>
</template>

<script>
import UserSignUpFormConsentDialog from './UserSignUpFormConsentDialog'
import BaseInput from './BaseInput'
import useVuelidate from '@vuelidate/core'
import { maxLength, required, email, sameAs } from '@vuelidate/validators'
const mustBeTrue = (value) => value === true

import validatorMigrationMixin from 'mixins/validatorMigrationMixin'



export default {
  name: 'UserSignUpForm',
  mixins: [validatorMigrationMixin],
  components: {
    UserSignUpFormConsentDialog,
    BaseInput
  },
  setup(){
    return {
      v$: useVuelidate()
    }
  },
  props: {
    isLoading: {
      type: Boolean,
      default: false
    }
  },
  data () {
    return {
      form: {
        firstName: null,
        lastName: null,
        company: null,
        isBroker: false,
        phoneNumber: null,
        email: '',
        plainPassword: '',
        passwordRepeated: ''
      },
      accept: false,
      typePasswordInput: 'password',
      showConsentDialog: 0
    }
  },
  computed: {
    payload () {
      let { passwordRepeated, ...payload } = this.form
      payload.preferredLanguage = this.$i18n.locale.substring(0, 2)

      return payload
    },
    terms () {
      return this.$store.state.page.current
    }
  },
  validations: {
    form: {
      firstName: {
        maxlength: maxLength(180)
      },
      lastName: {
        maxlength: maxLength(128)
      },
      company: {
        maxlength: maxLength(128)
      },
      isBroker: {},
      phoneNumber: {
        maxlength: maxLength(128),
        required
      },
      email: {
        required,
        email
      },
      plainPassword: {
        required
      },
      passwordRepeated: {
        // sameAsPlainPassword: sameAs(()=>this.v$.form.plainPassword)
      }
    },
    accept: {
      mustBeTrue
    }
  },
  methods: {
    setTypePasswordInput () {
      this.typePasswordInput = this.typePasswordInput === 'password' ? 'text' : 'password'
    },
    submit () {
      this.v$.$touch()

      if (this.v$.$invalid) {
        // console.log('invalid vuelidate')
      } else {
        // console.log('valid')
        this.$emit('submit-signup', this.payload)
      }
    },
    openConsentDialog (evt) {
      if (!this.terms) {
        return
      }
      evt.preventDefault()
      evt.stopPropagation()
      this.showConsentDialog++
    }
  },
  created () {
    // console.log('created')
    this.$store.dispatch('fetchItem', {
      url: '/api/static_contents/general-terms',
      commit: {
        property: 'page.current'
      }
    })
      .catch(e => {

      })
  }
}
</script>
