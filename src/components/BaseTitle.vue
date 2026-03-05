<template>
  <div
    class="row q-gutter-sm items-center header"
  >
    <div v-if="icon">
      <q-icon :name="icon" size="35px"/>
    </div>
    <h1 class="text-h5 text-uppercase q-mb-none ltsp-sm" :style="styleTitle">
      {{ title }}
    </h1>
  </div>
</template>
<script>
export default {
  name: 'BaseTitle',
  props: {
    icon: {
      type: String
    },
    title: {
      type: String,
      required: true
    },
    styleTitle: {
      type: String,
      default: ''
    }
  }
}
</script>

<style lang="stylus" scoped>@require '../css/app.styl';
.header
  @media screen and (max-width: $breakpoint-sm)
    justify-content center
    text-align center
</style>
