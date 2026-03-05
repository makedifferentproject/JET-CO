<template>
  <q-stepper
    v-model="step"
    vertical
    done-color="positive"
    active-color="jc-black"
    animated
    flat
    class="bg-transparent"
    keep-alive
  >
    <q-step
      :name="1"
      :title="titleStepOne"
      icon="settings"
      :done="true"
    >
    </q-step>

    <q-step
      :name="3"
      icon="account_circle"
      :title="$t('actions.login_or_create_an_account')"
      :done="isAuthenticated"
      color="jc-grey"
      v-if="isAuthenticated"
    >
      <reservation-stepper-authentication-step class="q-my-lg" />
    </q-step>

    <q-step
      :name="2"
      :title="$t('actions.specify_your_request')"
      icon="info"
      :done="step > 2"
      color="jc-grey"
    >
      <q-stepper-navigation>
        <form>
          <slot name="form-step-two"></slot>
          <q-btn
            @click.prevent="$emit('submitStepTwo')"
            color="jc-black"
            text-color="white"
            type="submit"
            :label="$t('label.continue')"
          />

          <q-btn
            flat
            v-if="backLinkStepTwo"
            v-go-back="backLinkStepTwo"
            :label="$t('label.back')"
            class="q-ml-sm text-jc-black"
          />
        </form>
      </q-stepper-navigation>
    </q-step>

    <q-step
      v-if="!isAuthenticated"
      :name="3"
      icon="account_circle"
      :title="$t('actions.login_or_create_an_account')"
      :done="$store.getters['user/isAuthenticated']"
      color="jc-grey"
      class="step-auth"
    >
      <reservation-stepper-authentication-step
        class="q-my-lg"
        @login-success="emitStepThree"
      />
    </q-step>
  </q-stepper>
</template>

<script>
import ReservationStepperAuthenticationStep from 'components/ReservationStepperAuthenticationStep'

export default {
  name: 'ReservationStepper',
  props: {
    titleStepOne: {
      type: String,
      required: true
    },
    backLinkStepTwo: {
      type: [Object, String]
    }
  },
  components: {
    ReservationStepperAuthenticationStep
  },
  computed: {
    step () {
      return this.$store.state.flightSearch.currentStep
    }
  },
  data () {
    return {
      isAuthenticated: this.$store.getters['user/isAuthenticated']
    }
  },
  methods: {
    emitStepThree (token) {
      this.$emit('submitStepThree', token)
    }
  }
}
</script>

<style scoped lang="stylus">@require '../css/app.styl';
:deep(.step-auth) {
  .q-stepper__step-inner {
    padding: 0;
  }
}
</style>
