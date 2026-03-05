<template>
  <base-select-api-item
    clearable
    :fetch-items-payload="{
      url: '/api/cities/companies?name='
    }"
    :label="$t('search_by_city')"
    label-color="grey-9"
    dense
    :value="value"
    has-auto-completion
    hide-bottom-space
    @input="$emit('input', $event)"
    @update:model-value="$emit('input', $event)"
  >
    <template v-slot:prepend>
      <q-icon name="location_searching" />
    </template>
  </base-select-api-item>
</template>

<script>
export default {
  name: 'CompanyListFiltersCity',
  props: {
    value: {
      required: true
    }
  }
}
</script>

<style lang="stylus" scoped>@require '../css/app.styl';
:deep(.q-field--outlined .q-field__control:before) {
  border: none;
}
</style>
