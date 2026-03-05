<template>
  <div class="jc-icon-banner row items-center" @click="showing = !showing" >
    <div
      class="q-ma-none bg-white q-px-xs cursor-pointer relative-position row items-center full-height rounded-borders"
    >
      <slot />
      <img :src="image" :alt="image" class="non-selectable"/>
    </div>
    <q-tooltip v-model="showing" :content-class="['text-caption']">
      {{ label }}
    </q-tooltip>
  </div>
</template>

<script>
export default {
  name: 'BaseLegIconAircraft',
  props: {
    label: {
      type: String,
      required: true
    },
    image: {
      type: String,
      required: true
    }
  },
  data () {
    return {
      showing: false
    }
  }
}
</script>

<style lang="stylus" scoped>@require '../css/app.styl';
.jc-icon-banner
  height 22px
  padding 0 0.2rem

  &:first-child
    min-width 38px

  @media screen and (max-width: $breakpoint-xs)
    padding 0 0.2rem

  img
    height 13px

    @media screen and (min-width: $breakpoint-xs)
      height 16px
</style>
