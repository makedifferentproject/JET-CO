<template>
  <div class="wrapper">
    <div
      class="flex q-gutter-sm items-center no-wrap tabs"
    >
      <map-tabs-item
        v-for="(link, i) in links"
        :key="i"
        :to="link.to"
        :label="link.label"
        :icon="link.icon"
      />
    </div>
  </div>
</template>

<script>
import MapTabsItem from 'components/MapTabsItem'
export default {
  name: 'MapTabs',
  components: {
    MapTabsItem
  },
  data () {
    return {
    }
  },
  computed: {

    links () {
      return [
        {
          to: { name: 'map_companies' },
          label: this.$t('map_view'),
          icon: 'map_view.svg'
        },
        {
          to: { name: 'companies_list' },
          label: this.$t('list_view'),
          icon: 'list_view.svg'
        },
        {
          to: { name: 'map_aircrafts' },
          label: this.$t('aircrafts'),
          icon: 'airplane_2.svg'
        }
      ]
    }
  }
}
</script>

<style lang="stylus" scoped>@require '../css/app.styl';
.wrapper {
  max-width: 820px;
}

.tabs {
  @media screen and (min-width: $breakpoint-xs) {
    margin-left: 40px;
  }
}
</style>
