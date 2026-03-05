<template>
  <q-route-tab
    :icon="icon"
    :to="to"
    exact
    :label="label"
  />
</template>

<script>
export default {
  name: 'TheMobileNavigationRouteTab',
  props: {
    nameIcon: {
      type: String,
      required: true
    },
    to: {
      type: [String, Object],
      required: true
    },
    label: {
      type: String,
      required: true
    }
  },
  computed: {
    icon () {
      // let i = this.$route.path === this.to ? this.nameIcon + '-yellow' : this.nameIcon
      return 'img:/statics/' + this.nameIcon + '.svg'
    }
  }
}
</script>

<style scoped lang="stylus">@require '../css/app.styl';
:deep(.q-tab__label) {
  // font-size: 11px;
  @media screen and (max-width: 600px) {
    display: none;
  }
}
</style>
