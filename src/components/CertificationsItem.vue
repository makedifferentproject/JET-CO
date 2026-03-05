<template>
  <div class="relative-position">
    <img
      :src="$store.state.baseAssetUrl + certification.image.imageName"
      :alt="certification.name"
      :class="[certification.link ? 'cursor-pointer' : '']"
      @click="open"
      :style="'height:' + height"
    />
    <q-tooltip anchor="top middle" self="center middle">
      {{ certification.name }}
    </q-tooltip>
  </div>
</template>

<script>
import { openURL } from 'quasar'
import srcsetMixin from 'mixins/srcsetMixin'
export default {
  name: 'CertificationsItem',
  data () {
    return {}
  },
  mixins: [
    srcsetMixin
  ],
  props: {
    certification: {
      type: Object,
      required: true
    },
    height: {
      type: String,
      default: '50px'
    }
  },
  methods: {
    open () {
      if (this.certification.link) {
        openURL(this.certification.link)
      }
    }
  }
}
</script>

<style lang="stylus" scoped>@require '../css/app.styl';

</style>
