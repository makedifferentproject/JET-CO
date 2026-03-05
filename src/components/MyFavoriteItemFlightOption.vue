<template>
  <div
    class=" text-center col-shrink q-mt-none bg-jc-black text-jc-yellow q-px-sm jc-flight-option text-caption q-my-xs"
  >
    {{ label }}
  </div>
</template>

<script>
export default {
  name: 'MyFavoriteItemFlightOption',
  props: {
    label: {
      type: String,
      required: true
    }
  }
}
</script>

<style scoped lang="stylus">@require '../css/app.styl';
.jc-flight-option
  border-radius 0.5rem
  padding-top 0.1rem
  padding-bottom 0.1rem
</style>
