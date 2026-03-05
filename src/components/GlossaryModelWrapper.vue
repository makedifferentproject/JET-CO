<template>
  <basic-card-item
    class="cursor-pointer"
    @click="carousel++"
    :label="model.modelFullName"
    :imageSrc="imageSrc"
    :imageSrcset="imageSrcset"
  >
    <carousel-pictures
      :pictures="pictures"
      :show="carousel"
      @close="carousel = 0"
    />

  </basic-card-item>
</template>

<script>
import srcsetMixin from 'mixins/srcsetMixin'
import BasicCardItem from 'components/BasicCardItem'
import CarouselPictures from 'components/CarouselPictures'

export default {
  name: 'GlossaryModelWrapper',
  mixins: [
    srcsetMixin
  ],
  components: {
    BasicCardItem,
    CarouselPictures
  },
  props: {
    model: {
      type: Object,
      required: true
    }
  },
  data () {
    return {
      carousel: 0,
      slide: 0,
      pictures: []
    }
  },
  mounted () {
    let pictures = []
    for (let i = 0; i < this.model.aircrafts.length; i++) {
      this.model.aircrafts[i].pictures.forEach(picture => {
        pictures.push(picture)
      })
    }
    this.pictures = pictures
  },
  computed: {
    imageSrc () {
      return this.$store.state.baseAssetUrl + this.model.aircrafts[0].pictures[0].imageName
    },
    imageSrcset () {
      return this.getSrcset(this.model.aircrafts[0].pictures[0])
    }
  }
}
</script>

<style>
</style>
