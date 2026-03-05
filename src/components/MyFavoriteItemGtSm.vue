<template>
  <div class="q-ma-none q-pa-none full-width">
    <div class="row q-col-gutter-sm full-width q-mt-none">
      <div class="col-md-8 col-lg-9 row q-mt-none q-gutter-md items-center q-pt-none jc-first-container">
        <div class="q-mt-none jc-delete-container">
          <delete-btn
            :iri="favorite['@id']"
            class="jc-btn"
          ></delete-btn>
        </div>
        <div class="q-mt-none col-3 col-lg-2 jc-flight-options">
          <my-favorite-item-type-flight :label="$t('typeFlight.' + favorite.typeFlight)"></my-favorite-item-type-flight>

          <div
            class="row justify-center items-center q-my-xs"
            v-if="favorite.aircraftServices.length"
          >
            <base-leg-icon-aircraft
              v-for="s in favorite.aircraftServices"
              :key="s['@id']"
              :label="$transFromApi(s, 'label')"
              :image="$store.state.baseAssetUrl + s.icon.imageName"
              class="col-4 row justify-center q-mt-xs"
            ></base-leg-icon-aircraft>
          </div>
        </div>
        <div class="q-mt-none row column gt-sm col">
          <my-favorite-item-leg :leg="favorite.legs[0]"></my-favorite-item-leg>
        </div>
      </div>
      <div class="col-md-4 col-lg-3 row q-gutter-sm items-center no-wrap q-mt-none q-pt-none">
        <div class="q-mt-none q-pl-sm gt-sm">
          <q-btn
            round
            :icon="!showLegs ? 'keyboard_arrow_down' : 'keyboard_arrow_up'"
            outline
            size="sm"
            :color="!showLegs ? 'jc-black' : 'jc-yellow'"
            v-if="favorite.typeFlight === 'multiple_destinations'"
            style="border-width:2px"
            @click="showLegs = !showLegs"
          />
        </div>

        <my-favorite-item-flight-options
          :favorite="favorite"
          class="col justify-center"
        ></my-favorite-item-flight-options>

        <div class="q-mt-none">
          <search-inject-btn @inject="$emit('inject')"></search-inject-btn>
        </div>
      </div>
    </div>

    <q-expansion-item
      v-model="showLegs"
      header-style="display:none"
      class="col-12 q-mt-none gt-sm"
      v-if="
        favorite.typeFlight === 'multiple_destinations' &&
          favorite.legs.length > 1
      "
    >
      <div class="full-width">
        <div class="row q-col-gutter-sm full-width">
          <div class="col-8 col-lg-9 row q-mt-none  q-gutter-md items-center q-pt-none jc-first-container">
            <div class="q-mt-none jc-delete-container"></div>
            <div class="q-mt-none col-3 col-lg-2 jc-flight-options"></div>
            <div class="col q-mt-none row column jc-legs">
              <my-favorite-item-leg
                :leg="leg"
                v-for="leg in otherLegs"
                :key="leg['@id']"
              ></my-favorite-item-leg>
            </div>
          </div>
        </div>
      </div>
    </q-expansion-item>
  </div>
</template>

<script>
import DeleteBtn from 'components/MyFavoriteItemDeleteBtn'
import MyFavoriteItemFlightOptions from 'components/MyFavoriteItemFlightOptions'
import MyFavoriteItemLeg from 'components/MyFavoriteItemLeg'
import MyFavoriteItemTypeFlight from 'components/MyFavoriteItemTypeFlight'
import SearchInjectBtn from 'components/MyFavoriteItemSearchInjectBtn'
export default {
  name: 'MyFavoriteItemGtSm',
  props: {
    favorite: {
      type: Object,
      required: true
    }
  },
  data () {
    return {
      showLegs: false
    }
  },
  components: {
    DeleteBtn,
    MyFavoriteItemFlightOptions,
    MyFavoriteItemLeg,
    MyFavoriteItemTypeFlight,
    SearchInjectBtn
  },
  computed: {
    otherLegs () {
      if (this.favorite.typeFlight === 'multiple_destinations') {
        return this.favorite.legs.slice(1)
      }
      return null
    }
  }
}
</script>

<style scoped lang="stylus">@require '../css/app.styl';
$width-delete-btn = 30px;

.jc-first-container {
  flex-wrap: nowrap;

  .jc-delete-container {
    width: $width-delete-btn;
  }
}
</style>
