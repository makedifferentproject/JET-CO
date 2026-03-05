<template>
 <div class="flex q-gutter-x-md items-center no-wrap">
    <q-icon
      name="language"
      class="icon"
    />
    <a
      :href="websiteUrl"
      class="text-black link"
      @click.prevent="openLink"
    >{{formattedUrl}}</a>
 </div>
</template>

<script>
import { openURL } from 'quasar'
export default {
  name: 'ComponentShowHeadWebsite',
  props: {
    websiteUrl: {
      type: String,
      required: true
    }
  },
  computed: {
    formattedUrl () {
      return this.websiteUrl.replace(/(^\w+:|^)\/\//, '')
    }
  },
  methods: {
    openLink () {
      openURL(this.websiteUrl)
    }
  }
}
</script>

<style lang="stylus" scoped>@require '../css/app.styl';
.icon
  font-size: 18px;

.link
  text-decoration none
</style>
