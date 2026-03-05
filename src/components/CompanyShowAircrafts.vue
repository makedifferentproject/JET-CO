<template>
  <div class="row">
    <show-page-title
      class="col-12 offset-sm-1 title"
      :label="$t('title.aircraft', aircrafts.length)"
    />
    <div class="col-12 row q-mt-sm relative-position">

      <company-show-aircraft-wrapper
        v-for="aircraft in aircrafts"
        :key="aircraft['@id']"
        :aircraft="aircraft"
        class="col-6 col-md-4 col-lg-3 q-px-xs q-py-xs"
      />
      <q-inner-loading :showing="loading">
        <q-spinner
          size="100px"
          color="black"
          class="z-max"
        />
      </q-inner-loading>

      <q-pagination
        class="flex justify-center col-12 q-mt-sm"
        :value="current"
        :max="max"
        color="black"
        direction-links
        @input="onInput"
        @update:model-value="onInput"
        :max-pages="5"
        boundary-numbers
        v-if="showPagination"
      >
      </q-pagination>

    </div>

  </div>

</template>

<script>
import CompanyShowAircraftWrapper from 'components/CompanyShowAircraftWrapper'
import ShowPageTitle from 'components/ShowPageTitle'
import queryString from 'query-string'

export default {
  name: 'CompanyShowAircrafts',
  components: {
    CompanyShowAircraftWrapper,
    ShowPageTitle
  },
  data () {
    return {
      current: 1,
      loading: false,
      aircrafts: []
    }
  },
  methods: {
    onInput (ev) {
      if (ev !== this.current && this.showPagination) {
        // console.log('onInput pagination', ev)
        let urlParsed = queryString.parseUrl(this.view['hydra:first'])
        urlParsed.query.page = ev
        let url = queryString.stringifyUrl(urlParsed)
        // console.log('url', url)
        this.loading = true
        this.$store.dispatch('fetchItems', {
          url: url,
          commits: {
            'aircraft.all': 'hydra:member',
            'aircraft.view': 'hydra:view',
            'aircraft.totalItems': 'hydra:totalItems'
          }
        })
          .then(r => {
            this.aircrafts = r.data['hydra:member'] // due ti bug, can't figure it out why a computed property does not work
            this.loading = false
            this.current = ev
          })
          .catch(e => {
            this.loading = false
          })
      }
    }
  },
  computed: {
    showPagination () {
      return !!this.view['hydra:first']
    },
    view () {
      return this.$store.state.aircraft.view
    },
    max () {
      if (!this.showPagination) {
        return null
      }
      let parsedUrl = queryString.parse(this.view['hydra:last'])
      return Number(parsedUrl.page)
    }
  },
  created () {
    // console.log('view', this.$store.state.aircraft.view)
    this.aircrafts = this.$store.state.aircraft.all
  }
}
</script>

<style lang="stylus" scoped>@require '../css/app.styl';
.title
  @media screen and (max-width: $breakpoint-xs)
    text-align center
</style>
