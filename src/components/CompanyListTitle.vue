<template>
  <div class="q-px-md row text-uppercase wrapper">
    <div class="col-sm-7">
      <!-- Company -->
      {{ $t("label.air_operators") }}
    </div>
    <div class="col-sm-5">
      <!-- Country -->
      {{ $t("label.country") }}, {{ $t("label.city") }}
    </div>
  </div>
</template>

<script>
export default {
  name: 'CompanyListTitle'

}
</script>

<style lang="stylus" scoped>@require '../css/app.styl';
.wrapper
  /* background-color #fff */
  margin 0 0 18px
  color #848484
  letter-spacing 0.2em
  font-size 14px
</style>
