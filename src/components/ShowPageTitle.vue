<template>
  <div>
    <h3
      class="text-uppercase q-mb-none ltsp-sm title"
      :style="classT"
    >
      {{ label }}
    </h3>
  </div>
</template>

<script>
export default {
  name: 'ShowPageTitle',
  props: {
    label: {
      type: String,
      required: true
    },
    classT: {
      type: String,
      required: false
    }
  }
}
</script>

<style lang="stylus" scoped>@require '../css/app.styl';
.title {
  font-size: 24px;
}
</style>
