<template>
  <q-btn
    color="jc-yellow"
    size="sm"
    text-color="jc-black"
    @click="$emit('inject')"
    rounded
  >
    <span class="q-px-xs text-subtitle1 text-weight-bold ltsp-md">{{ $t('actions.rapid_search') }}</span>
  </q-btn>
</template>

<script>
export default {
  name: 'MyFavoriteItemSearchInjectBtn'
}
</script>
