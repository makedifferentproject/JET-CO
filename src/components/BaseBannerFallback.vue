<template>
  <q-banner class="bg-grey-3 ">
    <div
      v-html="label"
      v-if="rawHtml"
    ></div>
    <div v-else>{{label}}</div>

    <template #action>
      <slot name="action" />
    </template>
  </q-banner>
</template>

<script>
export default {
  name: 'BaseBannerFallback',
  props: {
    label: {
      type: String,
      required: true
    },
    rawHtml: {
      type: Boolean,
      default () {
        return false
      }
    }
  }
}
</script>

<style>
</style>
