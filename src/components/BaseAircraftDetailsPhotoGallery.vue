<template>
  <div class="jc-gallery">
    <div>
      <div class="jc-btn-gallery-container row items-center justify-center">
        <q-btn
          class=""
          rounded
          size="sm"
          color="jc-yellow"
          text-color="jc-black"
          @click="carousel = true"
        >
          <div class="row">
            <q-img
              src="/statics/picture.svg"
              style="width:20px;padding-right:2px"
            />
            <div>{{ $t("label.photoGallery") }}</div>
          </div>
        </q-btn>
      </div>
      <q-img
        src="/statics/gallery_aircraft_2_original_400w.png"
        alt="inside the plane"
        class="img-gallery"
      ></q-img>
    </div>
    <q-dialog v-model="carousel">
      <q-carousel
        swipeable
        animated
        v-model="slide"
        control-color="white"
        navigation-icon="radio_button_unchecked"
        navigation
        fullscreen
        arrows
        class="bg-white shadow-1 rounded-borders"
      >
        <q-carousel-slide
          :name="i"
          class="column no-wrap flex-center"
          v-for="(picture, i) in aircraft.pictures"
          :key="picture['@id']"
        >
          <q-img
            :src="$store.state.baseAssetUrl + picture.imageName"
            :srcset="getSrcset(picture)"
            sizes="100vw"
          ></q-img>
        </q-carousel-slide>
        <template v-slot:control>
          <q-carousel-control position="top-right" :offset="[22, 24]">
            <q-btn
              round
              size="sm"
              color="white"
              text-color="black"
              icon="close"
              @click="carousel = false"
            />
          </q-carousel-control>
        </template>
      </q-carousel>
    </q-dialog>
  </div>
</template>

<script>
import srcsetMixin from 'mixins/srcsetMixin'
export default {
  name: 'BaseAircraftDetailsPhotoGallery',
  mixins: [
    srcsetMixin
  ],
  props: {
    aircraft: {
      type: Object,
      required: true
    }
  },
  data () {
    return {
      carousel: false,
      slide: 0
    }
  }
}
</script>

<style scoped lang="stylus">@require '../css/app.styl';
$width-gallery = 210px

@media screen and (max-width: $breakpoint-xs)
  :deep(.q-carousel__slide)
    padding 0

.jc-gallery
  text-align right

  > div
    position relative

    .img-gallery
      max-width $width-gallery
      text-align right

    .jc-btn-gallery-container
      z-index 1
      position absolute
      width $width-gallery
      height $width-gallery
      top 0
      right 0

  @media screen and (max-width: $breakpoint-xs)
    text-align center

    > div .jc-btn-gallery-container
      width 100%
</style>
