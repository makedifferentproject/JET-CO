<template>
  <div>
    <!-- inline style because it's injected in google map info window -->

    <div
      v-for="(aircrafts, category) in aircraftsGroupedByCategory"
      :key="category"
    >
      <div
        v-if="numAircrafts > 1 && category !== 'undefined'"
        class="text-weight-bold q-mt-md text-uppercase"
      >{{category}}</div>
      <div v-if="numAircrafts === 1">
        <map-aircrafts-info-window-single-item
          v-for="aircraft in aircrafts"
          :key="aircraft.id"
          :aircraft="aircraft"
        />
      </div>
      <ul v-else>
        <li
          v-for="aircraft in aircrafts"
          :key="aircraft.id"
        >

          <map-aircrafts-info-window-collection-item
            :aircraft="aircraft"
            class="q-mb-xs"
          />
        </li>
      </ul>
    </div>

  </div>

</template>

<script>
import MapAircraftsInfoWindowSingleItem from 'components/MapAircraftsInfoWindowSingleItem'
import MapAircraftsInfoWindowCollectionItem from 'components/MapAircraftsInfoWindowCollectionItem'

export default {
  name: 'MapAircraftsInfoWindow',
  props: {
    aircraftsGroupedByCategory: {
      type: Object,
      required: true
    },
    numAircrafts: {
      type: Number,
      required: true
    }
  },
  components: {
    MapAircraftsInfoWindowSingleItem,
    MapAircraftsInfoWindowCollectionItem
  }
}
</script>
