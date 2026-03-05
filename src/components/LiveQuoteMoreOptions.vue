<template>
  <div>
    <q-btn
      flat
      class="full-width"
      @click="show = !show"
    >
      <!-- <template style="display:block;"> -->
        <div class="width:100%">
          <div
            class="jc-img q-mt-xs"
            :class="{ 'jc-rotate': show }"
          ></div>
          <div class="q-mt-xs">
            {{ !show ? $t("label.more_options") : $t("label.less_options") }}
          </div>
        </div>
      <!-- </template> -->
    </q-btn>
    <q-expansion-item
      expand-separator
      header-style="display:none"
      class="q-mt-lg jc-more-options"
      v-model="show"
    >
      <slot name="fields"></slot>
    </q-expansion-item>
  </div>
</template>

<script>
export default {
  name: 'LiveQuoteMoreOptions',
  data () {
    return {
      show: false
    }
  },
  mounted () {
    if (this.$store.state.flightSearch.searchParams.aircraftServices.length > 0 || this.$store.state.flightSearch.searchParams.aircraftYearOfReleaseLimit) {
      this.show = true
    }
  }
}
</script>

<style scoped lang="stylus">@require '../css/app.styl';
.jc-more-options :deep(.q-separator) {
  display: none;
}

</style>
<style>
  .jc-img {
    transition: transform 0.3s ease;
    width:50px;
    height:25px;
    background:url(/statics/down.svg);
    background-size: cover;
    background-position: 50% 50%;
    margin: auto;
  }
  .jc-img.jc-rotate {
    transform: rotate(180deg);
  }
</style>
