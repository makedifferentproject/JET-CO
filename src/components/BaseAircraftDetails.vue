<template>
  <div class="row q-col-gutter-md">
    <div class="col-12" v-html="description" v-if="description"></div>
    <div v-if="aircraft.videoUrl" class="col-12">
      <iframe
        width="560"
        height="315"
        :src="aircraft.videoUrl"
        frameborder="0"
        allow="accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture"
        allowfullscreen
        style="max-width:100%; margin-left:auto; margin-right:auto; display:block"
      ></iframe>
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
      <div
        class="row items-center q-my-sm non-selectable"
        v-if="estimatedCarbonFare"
      >
        <div class="text-uppercase">
          <p class="q-mb-none">
            {{ $t("label.carbon_neutrality") }}
          </p>
        </div>
        <div class="col jc-dashed q-mx-sm"></div>
        <div class="text-uppercase text-jc-grey">
          <p class="q-mb-none">{{ estimatedCarbonFareFormatted }}</p>
        </div>
      </div>

      <div class="q-my-md flex items-center q-gutter-x-sm"

          v-if="company.certifications && company.certifications.length > 0"
      >
        <div class="text-uppercase text-weight-bold">{{$t('company_certified')}}</div>
        <certifications
          :certifications="company.certifications"
          height-item="40px"
          class="q-gutter-x-sm q-gutter-y-sm"
        />
      </div>
    </div>

    <base-aircraft-details-photo-gallery
      :aircraft="aircraft"
      class="col-12 col-sm-6"
      v-if="aircraft.pictures.length > 0"
    ></base-aircraft-details-photo-gallery>
    <div class="col-12 jc-questions">
      <div class="row q-gutter-sm jc-questions-title">
        <p class="text-weight-bold text-uppercase q-my-none">
          {{ $t("label.any_questions") }}
        </p>
        <p class="text-grey q-my-none">
          {{ $t("label.contact_the_operator") }}
        </p>
      </div>
      <div class="row q-gutter-md q-mt-sm">
        <p class="jc-contact bg-white q-py-xs q-px-md text-caption q-my-xs">
          <q-icon class="jc-icon" name="local_phone" size="1.4rem" />
          <a :href="'tel:' + company.phoneNumber">
            {{ company.phoneNumber }}
          </a>
        </p>
        <p class="jc-contact bg-white q-py-xs q-px-md text-caption q-my-xs">
          <q-icon class="jc-icon" name="local_post_office" size="1.4rem" />
          <a class="text-black" :href="'mailto:' + company.email">{{
            company.email
          }}</a>
        </p>
      </div>
    </div>
  </div>
</template>

<script>
import byStringMixin from 'mixins/byStringMixin'
import Certifications from 'components/Certifications'

export default {
  name: 'BaseAircraftDetails',
  mixins: [
    byStringMixin
  ],
  components: {
    Certifications
  },
  props: {
    aircraft: {
      type: Object,
      required: true
    },
    company: {
      type: Object,
      required: true
    },
    estimatedCarbonFare: {
      type: Number,
      default () {
        return null
      }
    }
  },
  data () {
    return {
      items: [
        'registrationNumber',
        // 'seatsAvailable',
        'yearOfRelease',
        'yearOfRefurbish',
        'flightAttendant',
        // 'aircraftCategory.name',
        'cabinHeight',
        'speedInKnots',
        'rangeInNauticalMiles'
        // 'model.modelFullName'
      ]
    }
  },
  computed: {
    estimatedCarbonFareFormatted () {
      if (!this.estimatedCarbonFare) {
        return null
      } else {
        let price = this.$convertPriceTo(this.estimatedCarbonFare, this.$store.state.currency.current)
        return this.$n(price, 'currency', this.$store.state.currency.current)
      }
    },
    details () {
      let r = []
      for (let index = 0; index < this.items.length; index++) {
        let property = this.items[index]
        let value = this.resolve(property, this.byString(this.aircraft, property))
        let caption = this.$te('aircraft.' + property + '_unit') ? this.$t('aircraft.' + property + '_unit') : null
        if (value !== null && value !== undefined) {
          let label = this.$t('aircraft.' + property)

          r.push({
            label: label,
            value: value,
            caption: caption
          })
        }
      }
      return r
    },
    description () {
      return this.$transFromApi(this.aircraft, 'profile')
    }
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

<style scoped lang="stylus">@require '../css/app.styl';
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
