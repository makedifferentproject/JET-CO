<template>
  <q-page padding class="flex flex-center">
    <div>
      <base-title icon="security" :title="title" class="q-mb-lg" />

      <form>
        <base-input
          :value="v$.form.plainPassword.$model"
          :error="
            v$.form.plainPassword.$dirty && v$.form.plainPassword.$invalid
          "
          :label="$t('label.password')"
          @input="setValue('plainPassword', $event)"
          @update:model-value="setValue('plainPassword', $event)"
          class="col"
          :showToggleType="false"
          :type="typePasswordInput"
        >
          <template v-slot:error>
            <div v-if="!v$.form.plainPassword.required">
              {{ $t("validators.required") }}
            </div>
          </template>
        </base-input>

        <base-input
          :value="v$.form.passwordRepeated.$model"
          :error="
            v$.form.passwordRepeated.$dirty && v$.form.passwordRepeated.$invalid
          "
          :label="$t('label.confirmYourPassword')"
          @input="setValue('passwordRepeated', $event)"
          @update:model-value="setValue('passwordRepeated', $event)"
          class="col"
          :type="typePasswordInput"
        >
          <template #error>
            <div v-if="!v$.form.passwordRepeated.sameAsPlainPassword">
              {{ $t("validators.sameAsPassword") }}
            </div>
          </template>
          <template #append>
            <q-icon
              :name="
                typePasswordInput === 'password'
                  ? 'visibility_off'
                  : 'visibility'
              "
              class="cursor-pointer"
              @click="setTypePasswordInput"
            />
          </template>
        </base-input>
        <q-btn
          :label="$t('actions.submit')"
          color="jc-yellow"
          text-color="jc-black"
          rounded
          class="q-mt-lg text-weight-bold ltsp-sm"
          @click="submit"
          :loading="loading"
        />
      </form>
    </div>
  </q-page>
</template>

<script>
import useVuelidate from '@vuelidate/core'
import { required, sameAs } from '@vuelidate/validators'
import validatorMigrationMixin from 'mixins/validatorMigrationMixin'
export default {
  name: 'PageUserNewPassword',
  mixins: [validatorMigrationMixin],
  computed: {
    title () {
      return this.$t('userAccount.newPassword')
    }
  },
  preFetch ({ currentRoute, redirect }) {
    if (!currentRoute.query.id || !currentRoute.query.token) {
      redirect('/')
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
        plainPassword: '',
        passwordRepeated: ''
      },
      loading: false,
      typePasswordInput: 'password'
    }
  },
  meta () {
    return {
      title: this.title + this.$store.getters['meta/appendedTitle']
    }
  },
  validations: {
    form: {
      plainPassword: {
        required
      },
      passwordRepeated: {
        sameAsPlainPassword: sameAs('plainPassword')
      }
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
        // console.log(this.$route.query.id)
        this.loading = true
        this.$store.dispatch('editItem', {
          url: `/api/clients/resetting/${this.$route.query.id}/${this.$route.query.token}`,
          payload: {
            plainPassword: this.form.plainPassword
          }
        })
          .then((r) => {
            // console.log('pwd updated', r)
            return this.$store.dispatch('user/login', {
              username: r.data.email,
              password: this.form.plainPassword
            })
          })
          .then((r) => {
            // console.log('login', r)
            this.loading = false
            this.$router.push({ name: 'user_profile' })
          })
          .catch(() => {
            this.loading = false
            this.$bus.emit('notifyError')
          })
      }
    }
  }
}
</script>

<style>
</style>
