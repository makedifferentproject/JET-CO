<template>
  <div>

    <q-tabs
      v-model="localTab"
      active-color="black"
      indicator-color="black"
      align="center"
      inline-label
    >
      <q-tab
        v-if="hasLiveQuoteAuthorization"
        :label="$t('tab.return')"
        @click.prevent="onClickLiveQuoteTab('return')"
        name="return"
      />
      <q-tab
        v-if="hasLiveQuoteAuthorization"
        :label="$t('tab.one_way')"
        @click.prevent="onClickLiveQuoteTab('one_way')"
        name="one_way"
      />
      <q-tab
        v-if="hasLiveQuoteAuthorization"
        :label="$t('tab.multiple_destinations')"
        @click.prevent="onClickLiveQuoteTab('multiple_destinations')"
        name="multiple_destinations"
      />
      <q-route-tab
        v-if="hasEmptyLegAuthorization"
        name="empty-legs"
        :to="{name: 'widget_empty_legs', params: {id: $route.params.id}}"
        :label="$t('title.empty_legs')"
      >
        <q-badge
          v-if="numEmptyLegs > 0 && tab !== 'empty-legs'"
          color="primary"
          text-color="black"
          floating
        >{{numEmptyLegs}}</q-badge>
      </q-route-tab>
    </q-tabs>
    <q-separator />
  </div>
</template>

<script>
export default {
  name: 'WidgetTabs',
  props: {
    tab: {
      required: true,
      type: String
    },
    numEmptyLegs: {
      type: Number,
      default: 0
    },
    hasLiveQuoteAuthorization: {
      type: Boolean,
      required: true
    },
    hasEmptyLegAuthorization: {
      type: Boolean,
      required: true
    }
  },
  data () {
    return {
      localTab: null
    }
  },
  watch: {
    tab: {
      immediate: true,
      handler: 'setLocalTab'
    }
  },
  methods: {
    setLocalTab () {
      this.localTab = this.tab
    },
    onClickLiveQuoteTab (name) {
      // console.log('on click live quote tabs')
      this.$store.commit('mutate', {
        property: 'flightSearch.currentTab',
        value: name
      })
      if (this.$route.name !== 'widget_live_quote') {
        this.$router.push({ name: 'widget_live_quote' })
      }
    }
  }
}
</script>

<style lang="stylus" scoped>@require '../css/app.styl';
@media screen and (max-width: 500px) {
  :deep(.q-tab) {
    padding: 0 8px;
  }

  :deep(.q-tab__label) {
    font-size: 12px;
  }
}
</style>
