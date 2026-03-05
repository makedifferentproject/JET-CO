<template>
  <q-card-section>
    <form @submit.prevent>
      <div>
        <user-profile-header
          :label="form.firstName + ' ' + form.lastName"
          class="justify-center q-mb-lg"
        />

        <div class="row q-gutter-md">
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

        <base-toggle
          v-model="v$.form.isBroker.$model"
          :label="$t('label.isBroker')"
          class="q-mt-md"
        >
        </base-toggle>

        <base-select-country
          :value="v$.form.nationality.$model"
          :error="v$.form.nationality.$dirty && v$.form.nationality.$invalid"
          @input="setValue('nationality', $event)"
          @update:model-value="setValue('nationality', $event)"
          :label="$t('label.nationality')"
        />

        <!-- Contact informations -->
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

        <div class="text-h6 q-pb-md q-mt-lg">
          {{ $t("userAccount.update_your_password") }}
        </div>

        <div class="row q-col-gutter-md">
          <base-input
            v-model="v$.plainPassword.$model"
            :error="v$.plainPassword.$dirty && v$.plainPassword.$invalid"
            :label="$t('label.password')"
            class="col"
            :showToggleType="false"
            :type="typePasswordInput"
            :readonly="readonly"
          >

          </base-input>

          <base-input
            v-model="v$.passwordRepeated.$model"
            :error="v$.passwordRepeated.$dirty && v$.passwordRepeated.$invalid"
            :label="$t('label.confirmYourPassword')"
            class="col"
            :type="typePasswordInput"
            :readonly="readonly"
          >
            <template #error>
              <div v-if="!v$.passwordRepeated.sameAsPlainPassword">{{$t('validators.sameAsPassword')}}</div>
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

      </div>

      <q-btn
        :loading="isLoading"
        :label="$t('ok')"
        color="primary"
        text-color="jc-black"
        class="full-width q-mt-lg col"
        type="submit"
        @click="submit"
        rounded
      />
    </form>
  </q-card-section>
</template>

<script>
import BaseInput from './BaseInput'
import { cloneDeep } from 'lodash'
import useVuelidate from '@vuelidate/core'
import { maxLength, required, email, sameAs } from '@vuelidate/validators'
import validatorMigrationMixin from 'mixins/validatorMigrationMixin'
import UserProfileHeader from 'components/UserProfileHeader'

export default {
  name: 'UserProfile',
  components: {
    UserProfileHeader,
    BaseInput
  },
  mixins: [
    validatorMigrationMixin
  ],
  setup(){
    return {
      v$: useVuelidate()
    }
  },
  created () {
    this.preventAutoFillWorkAround()
    this.form = cloneDeep(this.$store.state.user.details)
    this.initialEmail = this.$store.state.user.details.email
  },
  data () {
    return {
      isLoading: false,
      form: {
        firstName:"",
        lastName:"",
        company:"",
        isBroker:"",
        nationality:"",
        phoneNumber:"",
        email:""
      },
      plainPassword: '',
      passwordRepeated: '',
      typePasswordInput: 'password',
      initialEmail: null,
      readonly: true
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
      nationality: {},
      phoneNumber: {
        required
      },
      email: {
        required,
        email
      }
    },
    plainPassword: {
    },
    passwordRepeated: {
      // sameAsPlainPassword: sameAs('plainPassword')
    }
  },
  computed: {
    payload () {
      let { firstName, lastName, company, isBroker, nationality, phoneNumber, email, ...rest } = cloneDeep(this.form) // eslint-disable-line
      let payload = {
        firstName: firstName,
        lastName: lastName,
        company: company,
        isBroker: isBroker,
        phoneNumber: phoneNumber
      }
      payload.nationality = nationality ? nationality['@id'] : null

      if (this.plainPassword.length > 0) {
        payload.plainPassword = this.plainPassword
      }

      if (email !== this.initialEmail) {
        payload.pendingEmail = email
      }

      return payload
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
        // console.log('payload', this.payload)
        this.isLoading = true

        // console.log('payload', this.payload)

        this.$store.dispatch('editItem', {
          url: '/api/clients/' + this.form.id,
          payload: this.payload
        })
          .then((r) => {
            this.$store.commit('mutate', {
              property: 'user.details',
              value: r.data
            })
            this.$q.notify({
              message: this.$t('notify.accountEdited')
            })

            if (this.initialEmail !== this.form.email) {
              this.$q.notify({
                message: this.$t('notify.confirmYourEmail'),
                timeout: 0,
                multiline: true,
                actions: [
                  { label: this.$t('actions.close'), color: 'white', handler: () => { /* ... */ } },
                  {
                    label: this.$t('send_email'),
                    color: 'primary',
                    handler: () => {
                      // console.log('id user', r.data.id)
                      this.$store.dispatch('fetchItem', {
                        url: '/api/email/invite/' + r.data.id
                      })
                    } }
                ]
              })
            }
            this.isLoading = false
            this.plainPassword = ''
            this.passwordRepeated = ''
            this.initialEmail = this.form.email
          })
          .catch(e => {
            this.isLoading = false
            // console.log(e)
          })
      }
    },
    preventAutoFillWorkAround () {
      this.readonly = true
      setTimeout(() => {
        this.readonly = false
      }, 500)
      this.plainPassword = ''
      this.passwordRepeated = ''
    }
  }
}
</script>
