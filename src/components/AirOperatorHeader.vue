<template>
  <div class="row justify-center q-mb-md">
    <div class="col-12">
      <div
        class="q-px-sm wrapper"
      >
        <div class="q-mt-sm flex q-gutter-x-lg q-gutter-y-md justify-between items-center">
          <slot />
        </div>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'AirOperatorHeader'
}
</script>

<style lang="stylus" scoped>@require '../css/app.styl';
.wrapper {
  max-width: 820px;
  margin-left: auto;
  margin-right: auto;
}
</style>
