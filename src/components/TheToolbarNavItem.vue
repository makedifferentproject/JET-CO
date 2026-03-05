<template>
  <div v-if="to">
    <q-route-tab
      :label="label"
      :to="to"
      exact
      active-class="text-jc-yellow"
      class="ltsp-sm jc-tab q-py-md"
    />
  </div>
  <div v-else>
    <q-tab
      :label="label"
      @click="open"
      exact
      active-class="text-jc-yellow"
      class="ltsp-sm jc-tab q-py-md"
    />
  </div>
</template>

<script>
import { openURL } from 'quasar'
export default {
  name: 'TheToolbarNavItem',
  props: {
    to: {},
    label: {
      type: String,
      required: true
    },
    externalUrl: {
      type: String
    }
  },
  methods: {
    open () {
      openURL(this.externalUrl)
    }
  }
}
</script>

<style scoped lang="stylus">@require '../css/app.styl';
.jc-tab :deep(.q-tab__label)
  font-size 11px
</style>
