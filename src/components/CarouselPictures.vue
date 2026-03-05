<template>
  <q-dialog v-model="showDialog">
    <q-carousel
      swipeable
      animated
      v-model="localSlide"
      control-color="black"
      navigation-icon="radio_button_unchecked"
      navigation
      padding
      fullscreen
      class="bg-white shadow-1 rounded-borders"
    >
      <q-carousel-slide
        :name="i"
        class="column no-wrap flex-center"
        v-for="(picture, i) in pictures"
        :key="picture['@id']"
      >
        <q-img
          :src="$store.state.baseAssetUrl + picture.imageName"
          :srcset="getSrcset(picture)"
          sizes="100vw"
        ></q-img>
      </q-carousel-slide>
      <template v-slot:control>
        <q-carousel-control
          position="top-right"
          :offset="[22, 24]"
        >
          <q-btn
            round
            size="sm"
            color="white"
            text-color="black"
            icon="close"
            @click="$emit('close')"
          />
        </q-carousel-control>
      </template>
    </q-carousel>
  </q-dialog>
</template>

<script>
import srcsetMixin from 'mixins/srcsetMixin'
export default {
  name: 'CarouselPictures',
  props: {
    show: { // hide if 0, show otherwise
      type: Number,
      required: true
    },
    pictures: {
      type: Array
    },
    slide: {
      type: Number,
      default: 0
    }
  },
  mixins: [
    srcsetMixin
  ],
  data () {
    return {
      showDialog: false,
      localSlide: 0
    }
  },
  watch: {
    show: {
      immediate: true,
      handler: 'setShowDialog'
    },
    slide: {
      immediate: false,
      handler: 'setLocalSlide'
    }
  },
  methods: {
    setShowDialog () {
      this.showDialog = !!this.show
    },
    setLocalSlide () {
      this.localSlide = this.slide
    }
  }
}
</script>
