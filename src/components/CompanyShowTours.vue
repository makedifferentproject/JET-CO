<template>
  <div class="row">
    <show-page-title
      class="col-12 offset-sm-1 title"
      :label="$t('title.tour', tours.length)"
    />
    <div class="col-12 row q-mt-sm relative-position">

      <router-link
        class="col-6 col-md-4 col-lg-3 q-px-xs q-py-xs"
        v-for="tour in tours" :key="tour['@id']"
        :to="{
          name: 'tour_show',
          params: {
            slug: slug(tour.title),
            id: tour.id
          }
        }"
      >
        <basic-card-item
          :label="tour.title"
          :imageSrc="getPicture(tour)"
          class="cursor-pointer"

        />
      </router-link>

      <q-inner-loading :showing="loading">
        <q-spinner
          size="100px"
          color="black"
          class="z-max"
        />
      </q-inner-loading>

    </div>

  </div>

</template>

<script>
import ShowPageTitle from 'components/ShowPageTitle'
import BasicCardItem from 'components/BasicCardItem'

export default {
  name: 'CompanyShowTours',
  components: {
    ShowPageTitle,
    BasicCardItem
  },
  props: {
    tours: {
      type: Array
    },
    company: {
      type: Object
    }
  },
  data () {
    return {
      current: 1,
      loading: false,
      confirm: false,
      currentTour: null
    }
  },
  methods: {
    getPicture (tour) {
      if (tour.pictures.length > 0) {
        return this.$store.state.baseAssetUrl + 'xs/' + tour.pictures[0].imageName
      }
      return '/statics/private_jet.jpg'
    },
    displayText () {
      if (this.text != null) {
        let locale = this.$i18n.locale.slice(0, 2)
        if (this.text[locale]) {
          return this.text[locale].content
        }
      }
      return this.$t('notify.redirect')
    },
    slug (str) {
      return str.toLowerCase()
      .normalize('NFKD')
      .replace(/[a-z]{1}[\'’]/g,'')
      .replace(/[^a-z0-9\s-]/g, '')
      .split(' ').join('-')
    }
  },
  computed: {
  }
}
</script>

<style lang="stylus" scoped>@require '../css/app.styl';
.title
  @media screen and (max-width: $breakpoint-xs)
    text-align center
</style>
