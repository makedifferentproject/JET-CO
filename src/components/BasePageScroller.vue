<template>
  <q-page-scroller
    :position="position"
    :scroll-offset="150"
    :offset="offset"
  >

    <q-btn
      color="grey-10"
      flat
      round
      icon="keyboard_arrow_up"
    />
  </q-page-scroller>
</template>

<script>
export default {
  name: 'BasePageScroller',
  props: {
    position: {
      type: String,
      default: 'bottom-right'
    }
  },
  computed: {
    offset () {
      return this.$q.screen.lt.md ? [18, 60] : [18, 18]
    }
  }
}
</script>
