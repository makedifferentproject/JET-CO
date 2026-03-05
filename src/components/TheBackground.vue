<template>
  <q-img
    src="/statics/bg.jpg"

    class="bg"
    style="z-index:-1"
  />
</template>

<script>
export default {
  name: 'TheBackground'
}
</script>

<style lang="stylus" scoped>@require '../css/app.styl';
.bg {
  position: fixed;
  top: 0;
  left: 0;
  /* Preserve aspet ratio */
  min-width: 100%;
  min-height: 100%;
}
</style>
