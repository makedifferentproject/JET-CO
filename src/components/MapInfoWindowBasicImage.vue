<template>
  <!-- inline style because it's injected in google map info window -->
  <img :src="src" />
</template>

<script>
export default {
  name: 'MapInfoWindowBasicImage',
  props: {
    image: {
      type: Object,
      required: true
    }
  },
  computed: {
    src () {
      // try to load small image, else load the original
      let srcsetSrc = this.image.srcset.length > 0 ? process.env.API_URL + this.image.srcset[0].path : null
      if (!srcsetSrc) {
        return process.env.IMG_URL + this.image.imageName
      }
      return srcsetSrc
    }
  }
}
</script>
