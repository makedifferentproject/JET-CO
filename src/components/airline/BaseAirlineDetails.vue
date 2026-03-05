<template>
  <div class="row q-col-gutter-md">

    <div v-if="hasDescriptionTexts === true" class="col-12 col-sm-6">

      <div v-if="description" class="q-py-sm">
        <b>{{ $t('label.description') }}</b>
        <div v-html="description"></div>
      </div>

      <div v-if="information" class="q-py-sm">
        <b class="text-capitalize">{{ $t('label.informations') }}</b>
        <div v-html="information"></div>
      </div>

      <div v-if="restriction" class="q-py-sm">
        <b>{{ $t('label.restriction') }}</b>
        <div v-html="restriction"></div>
      </div>
    </div>

    <div class="col-12 col-sm-6">
      <div
        v-for="(i, idx) in details"
        :key="idx"
        class="row items-center q-my-sm non-selectable"
      >
        <div class="text-uppercase">
          <p class="q-mb-none">
            {{ i.label }}
            <span class="text-caption" v-if="i.caption">({{ i.caption }})</span>
          </p>
        </div>
        <div class="col jc-dashed q-mx-sm"></div>
        <div class="text-uppercase text-jc-grey">
          <p class="q-mb-none">{{ i.value }}</p>
        </div>
      </div>

    </div>

  </div>
</template>

<script>
import byStringMixin from 'mixins/byStringMixin'
// import Certifications from 'components/Certifications'

export default {
  name: 'BaseTourDetails',
  mixins: [
    byStringMixin
  ],
  components: {
    // Certifications
  },
  props: {
    resultData: {
      type: Object,
      required: true
    }

  },
  data () {
    return {
      items: [
        'ageMinimum',
        'minPassengers',
        'maxPassengers',
        'type',
        'luggage'

      ],
      description: this.$transFromApi({ translations: this.resultData.apiTranslations }, 'description'),
      information: this.$transFromApi({ translations: this.resultData.apiTranslations }, 'information'),
      restriction: this.$transFromApi({ translations: this.resultData.apiTranslations }, 'restriction')
    }
  },
  computed: {
    // estimatedCarbonFareFormatted () {
    //   if (!this.estimatedCarbonFare) {
    //     return null
    //   } else {
    //     let price = this.$convertPriceTo(this.estimatedCarbonFare, this.$store.state.currency.current)
    //     return this.$n(price, 'currency', this.$store.state.currency.current)
    //   }
    // },
    hasDescriptionTexts () {
      return (this.description !== '' || this.information !== '' || this.restriction !== '')
    },

    details () {
      let r = []
      for (let index = 0; index < this.items.length; index++) {
        let property = this.items[index]
        let value = this.resolve(property, this.byString(this.resultData, property))
        // let caption = this.$te('aircraft.' + property + '_unit') ? this.$t('aircraft.' + property + '_unit') : null
        let caption = null
        if (value !== null && value !== undefined) {
          let label = this.$t('details.' + property)

          if (property === 'luggage') value += ' lbs'

          r.push({
            label: label,
            value: value,
            caption: caption
          })
        }
      }
      return r
    }
    // description () {
    //   return this.$transFromApi(this.aircraft, 'profile')
    // }
  },
  methods: {
    resolve (property, value) {
      if (value === null) {
        return value
      }
      switch (property) {
        case 'cabinHeight':
          let m = value / 39.37
          let ft = value / 12
          return Number.parseFloat(m).toFixed(2) + 'm / ' + Number.parseFloat(ft).toFixed(2) + 'ft'
        case 'flightAttendant':
          return value ? this.$t('yes') : this.$t('no')
        default:
          return value
      }
    }
  }
}
</script>

<style scoped lang="stylus">@require '../css/app.styl';@require '../../css/app.styl';
.jc-dashed
  height 1px
  width 100px
  border-bottom 1px dashed $jc-grey

.text-caption
  @media screen and (max-width: $breakpoint-xs)
    font-size 0.6rem

.jc-questions
  .jc-questions-title
    justify-content center

    @media screen and (min-width: 400px)
      justify-content normal

.jc-contact
  border-radius 15px

  a
    text-decoration none
    color $jc-black

  & > .jc-icon
    margin-right 1.2rem

  @media screen and (max-width: 400px)
    width 100%

    & > .jc-icon
      margin-right 0.5rem
</style>
