<template>
  <q-layout view="lHh Lpr lFf">
    <the-toolbar></the-toolbar>

    <the-background />
    <q-page-container>
      <transition
        appear
        mode="out-in"
        enter-active-class="animated fadeIn"
        leave-active-class="animated fadeOut"
      >
        <router-view />
      </transition>
      <the-footer class="footer"></the-footer>
    </q-page-container>
    <q-footer
      bordered
      class="bg-white text-primary lt-md"
    >
      <the-mobile-navigation
        active-color="black"
        indicator-color="black"
        class="text-jc-black fixed-bottom"
      ></the-mobile-navigation>
    </q-footer>
  </q-layout>
</template>

<script>
import TheBackground from 'components/TheBackground'
import TheFooter from 'components/TheFooter'
import TheMobileNavigation from 'components/TheMobileNavigation'
import TheToolbar from 'components/TheToolbar'

export default {
  name: 'MyLayout',
  components: {
    TheBackground,
    TheFooter,
    TheMobileNavigation,
    TheToolbar
  },
  data () {
    return {
      tab: null
    }
  }
}
</script>

<style lang="stylus" scoped>@require '../css/app.styl';
.footer {
  @media screen and (max-width: $breakpoint-sm) {
    margin-bottom: 3rem;
  }
}
</style>
