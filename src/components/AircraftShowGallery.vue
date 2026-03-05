<template>
  <div class="row">

    <show-page-title
      class="col-12 offset-sm-1 title"
      :label="$t('label.photoGallery')"
    />

    <div class="col-12 row q-mt-sm">
      <basic-card-item
        v-for="(picture, i) in pictures"
        :key="i"
        :imageSrc="$store.state.baseAssetUrl + picture.imageName"
        :imageSrcset="$store.state.baseAssetUrl + picture.imageName"
        class="col-6 col-md-4 col-lg-3 cursor-pointer  q-px-xs q-py-xs"
        @click="onClick(i)"
      />
    </div>

    <carousel-pictures
      :pictures="pictures"
      :show="carousel"
      :slide="slide"
      @close="carousel = 0"
    />

  </div>
</template>

<script>
import srcsetMixin from 'mixins/srcsetMixin'
import BasicCardItem from 'components/BasicCardItem'
import CarouselPictures from 'components/CarouselPictures'
import ShowPageTitle from 'components/ShowPageTitle'

export default {
  name: 'AircraftShowGallery',
  props: {
    pictures: {
      type: Array
    }
  },
  components: {
    BasicCardItem,
    CarouselPictures,
    ShowPageTitle
  },
  mixins: [
    srcsetMixin
  ],
  data () {
    return {
      carousel: 0,
      slide: 0
    }
  },
  methods: {
    onClick (i) {
      this.slide = i
      this.carousel++
    }
  }
}
</script>

<style lang="stylus" scoped>@require '../css/app.styl';
.title
  @media screen and (max-width: $breakpoint-xs)
    text-align center
</style>
