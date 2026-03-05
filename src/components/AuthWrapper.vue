<template>

  <div class="jc-card">
    <div class="row q-gutter-sm justify-center">
      <auth-tab-nav
        :label="$t('actions.logIn')"
        :active="activeTab === 'login'"
        @click="$router.push({name: 'user_authenticate'})"
      />
      <auth-tab-nav
        :label="$t('actions.signUp')"
        :active="activeTab === 'signup'"
        @click="$router.push({name: 'user_sign_up'})"
      />
    </div>
    <div class="q-px-md">

      <slot />
    </div>

  </div>

</template>

<script>
import AuthTabNav from 'components/AuthTabNav'
export default {
  name: 'AuthWrapper',
  components: {
    AuthTabNav
  },
  props: {
    activeTab: {
      type: String,
      required: true,
      validator: function (value) {
        return value === 'login' || value === 'signup'
      }
    }
  }
}
</script>
