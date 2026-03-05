<template>
  <q-btn
    rounded
    color="black"
    @click="$emit('click')"
    :loading="loading"
  >
    <template>
      <div class="ltsp-sm text-weight-bold">
        {{ $t("actions.search") }}
      </div>
    </template>
  </q-btn>
</template>

<script>
export default {
  name: 'CompanyListFiltersButton',
  props: {
    loading: {
      type: Boolean,
      default: false
    }
  }
}
</script>
