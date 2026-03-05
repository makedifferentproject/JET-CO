<template>
  <div class="q-ma-none q-py-xs q-px-sm full-width">
    <div class="q-col-gutter-sm full-width q-mt-none">
      <div class="row q-px-none q-mb-sm">
        <div>
          <delete-btn
            :iri="favorite['@id']"
            class="jc-btn"
          ></delete-btn>
        </div>
        <q-space></q-space>
        <div>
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
            ></base-leg-icon-aircraft>
          </div>
        </div>
      </div>

      <my-favorite-item-leg
        v-if="favorite.typeFlight !== 'multiple_destinations'"
        :leg="favorite.legs[0]"
        class="q-ml-none"
      ></my-favorite-item-leg>
      <div
        class="q-mt-none row q-pl-none"
        v-else
      >
        <my-favorite-item-leg
          v-for="leg in favorite.legs"
          :leg="leg"
          :key="leg['@id']"
          class="col-12"
        ></my-favorite-item-leg>
      </div>

      <my-favorite-item-flight-options :favorite="favorite"></my-favorite-item-flight-options>

      <div class="q-mt-md">
        <div class="full-width row justify-center q-pa-none jc-inject">
          <search-inject-btn @inject="$emit('inject')"></search-inject-btn>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import DeleteBtn from 'components/MyFavoriteItemDeleteBtn'
import MyFavoriteItemFlightOptions from 'components/MyFavoriteItemFlightOptions'
import MyFavoriteItemLeg from 'components/MyFavoriteItemLeg'
import MyFavoriteItemTypeFlight from 'components/MyFavoriteItemTypeFlight'
import SearchInjectBtn from 'components/MyFavoriteItemSearchInjectBtn'
export default {
  name: 'MyFavoriteItemLtMd',
  props: {
    favorite: {
      type: Object,
      required: true
    }
  },
  data () {
    return {
    }
  },
  components: {
    DeleteBtn,
    MyFavoriteItemFlightOptions,
    MyFavoriteItemLeg,
    MyFavoriteItemTypeFlight,
    SearchInjectBtn
  }
}
</script>

<style scoped lang="stylus">@require '../css/app.styl';
:deep(.jc-inject) {
  position: absolute;
  left: 0;
}
</style>
