<template>
  <div
    class="jc-type-flight text-uppercase bg-grey-12 q-py-xs q-px-md text-center"
  >
    {{ label }}
  </div>
</template>

<script>
export default {
  name: 'MyFavoriteItemTypeFlight',
  props: {
    label: {
      type: String,
      required: true
    }
  }
}
</script>

<style scoped lang="stylus">@require '../css/app.styl';
.jc-type-flight
  border-radius 1rem
</style>
