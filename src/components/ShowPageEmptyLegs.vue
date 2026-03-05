<template>
  <div class="row">
    <show-page-title
      class="col-12 offset-sm-1 title"
      :label="$t('title.empty_legs')"
    />
    <div class="col-12 q-mt-sm">

      <empty-legs-infinite-scroll :legs="emptyLegs" />
    </div>
  </div>
</template>

<script>
import EmptyLegsInfiniteScroll from 'components/EmptyLegsInfiniteScroll'
import ShowPageTitle from 'components/ShowPageTitle'

export default {
  name: 'ShowPageEmptyLegs',
  props: {
    emptyLegs: {
      type: Array,
      required: true
    }
  },
  components: {
    EmptyLegsInfiniteScroll,
    ShowPageTitle
  }
}
</script>

<style lang="stylus" scoped>@require '../css/app.styl';
.title
  @media screen and (max-width: $breakpoint-xs)
    text-align center
</style>
