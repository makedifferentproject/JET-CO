<template>
  <div class="row q-gutter-sm q-mt-none items-center">
    <my-favorite-item-flight-option
      v-if="favorite.isCargo"
      :label="$t('label.cargo')"
    >
    </my-favorite-item-flight-option>

    <my-favorite-item-flight-option
      v-if="favorite.isAmbulance"
      :label="$t('label.ambulance')"
    >
    </my-favorite-item-flight-option>

    <my-favorite-item-flight-option
      v-if="favorite.directFlight"
      :label="$t('label.direct_flight')"
    >
    </my-favorite-item-flight-option>
  </div>
</template>

<script>
import MyFavoriteItemFlightOption from 'components/MyFavoriteItemFlightOption'
export default {
  name: 'MyFavoriteItemFlightOptions',
  components: {
    MyFavoriteItemFlightOption
  },
  props: {
    favorite: {
      required: true,
      type: Object
    }
  }
}
</script>

<style>
</style>
