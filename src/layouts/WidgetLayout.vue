<template>
  <q-layout view="lHh Lpr lFf">

    <the-widget-toolbar />

    <the-background v-if="$route.query.background === 'true'" />
    <q-page-container>
      <transition
        appear
        mode="out-in"
        enter-active-class="animated fadeIn"
        leave-active-class="animated fadeOut"
      >
        <router-view />
      </transition>
    </q-page-container>
  </q-layout>
</template>

<script>
import TheBackground from 'components/TheBackground'
import TheWidgetToolbar from 'components/TheWidgetToolbar'
export default {
  name: 'WidgetLayout',
  components: {
    TheBackground,
    TheWidgetToolbar
  }
}
</script>
