<template>
  <div
    class="q-pt-lg q-pb-lg q-px-lg wrapper"
    style="height:100%"
  >
    <show-page-title :label="$t('label.informations')" />
    <div class="row q-col-gutter-x-xl q-col-gutter-y-md">
      <div
        v-if="profileAircraft.length > 0"
        class="col-12 col-md-6 col-lg-6"
        v-html="profileAircraft"
      ></div>

      <div
        class="col-12 col-md-6 col-lg-6 relative-position details"
        :class="{hideSeparator: profileAircraft.length === 0 }"
      >
        <aircraft-show-info-profile-item
          :label="$t('aircraft.registrationNumber')"
          :value="aircraft.registrationNumber"
        />
        <aircraft-show-info-profile-item
          :label="$t('aircraft.serialNumber')"
          :value="aircraft.serialNumber"
          v-if="aircraft.serialNumber"
        />
        <aircraft-show-info-profile-item
          :label="$t('label.year_release')"
          :value="aircraft.yearOfRelease"
          v-if="aircraft.yearOfRelease"
        />

        <aircraft-show-info-profile-item
          :label="$t('aircraft.yearOfRefurbish')"
          :value="aircraft.yearOfRefurbish"
          v-if="aircraft.yearOfRefurbish"
        />

        <aircraft-show-info-profile-item
          :label="$t(' aircraft.rangeInNauticalMiles')"
          :value="aircraft.rangeInNauticalMiles + 'NM'"
          v-if="aircraft.rangeInNauticalMiles"
        />

        <aircraft-show-info-services
          class="q-mt-sm"
          v-if="aircraft.aircraftServices.length > 0"
          :services="aircraft.aircraftServices"
        />
      </div>
    </div>
  </div>
</template>

<script>
import AircraftShowInfoProfileItem from 'components/AircraftShowInfoProfileItem'
import AircraftShowInfoServices from 'components/AircraftShowInfoServices'
import ShowPageTitle from 'components/ShowPageTitle'

export default {
  name: 'AircraftShowInfo',
  components: {
    AircraftShowInfoProfileItem,
    AircraftShowInfoServices,
    ShowPageTitle
  },
  props: {
    aircraft: {
      type: Object,
      required: true
    }
  },
  computed: {
    profileAircraft () {
      return this.$transFromApi(this.aircraft, 'profile')
    }
  }
}
</script>

<style module lang="stylus" scoped>@require '../css/app.styl';
.wrapper {
  background: #F9F9F9;

  .details {
    height: 100%;
    position: relative;

    &:before {
      position: absolute;
      top: 0;
      bottom: 0;
      content: '';
      left: 20px;
      width: 1px;
      background: #C4C4C4;

      @media screen and (max-width: $breakpoint-sm) {
        display: none;
      }
    }
  }

  .hideSeparator {
    &:before {
      display: none;
    }
  }
}
</style>
