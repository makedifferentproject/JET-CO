<template>
  <div>
    <q-btn
      rounded
      :color="isActive ? 'jc-black' : 'white'"
      :text-color="isActive ? 'jc-yellow' : 'jc-black'"
      :label="label"
      @click="setCurrentTab"
      class="q-px-sm ltsp-sm"
      dense
      size="12px"
    />
  </div>
</template>

<script>
export default {
  name: 'LiveQuoteTabsBtn',
  props: {
    tab: {
      type: String,
      required: true
    },
    label: {
      type: String,
      required: true
    }
  },
  computed: {
    currentTab () {
      return this.$store.state.flightSearch.currentTab
    },
    isActive () {
      return this.currentTab === this.tab
    }
  },
  methods: {
    setCurrentTab () {
      this.$store.commit('mutate', {
        property: 'flightSearch.currentTab',
        value: this.tab
      })
    }
  }
}
</script>

<style>
</style>
