<template>
  <div v-if="previousPath">
    <q-btn
      v-if="hasGoBack"
      v-go-back="previousPath"
      icon="keyboard_arrow_left"
      :text-color="$q.screen.lt.md ? 'black' : 'white'"
      round
      flat
    />
  </div>
</template>

<script>
export default {
  name: 'TheToolbarGoBackButton',
  computed: {
    previousPath () {
      return this.$store.state.previousRoute ? this.$store.state.previousRoute.fullPath : null
    },
    hasGoBack() {
      // Ici tu peux tester si la directive est enregistrée globalement
      return !!this.$.appContext.directives['go-back']
    }
  }
}
</script>
