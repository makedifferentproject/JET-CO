<template>
  <base-select-api-item
    clearable
    color="black"
    dense
    :fetch-items-payload="{
      url: '/api/aircraft_categories?pagination=false'
    }"
    hide-bottom-space
    :label="$t('aircraft.aircraftCategory.name')"
    label-color="grey-9"
    label-property="name"
    :value="value"
    @input="$emit('input', $event)"
    @update:model-value="$emit('input', $event)"
    style="min-width:220px"
  >
    <template v-slot:prepend>
      <q-icon name="settings" />
    </template>
  </base-select-api-item>
</template>

<script>
export default {
  name: 'AirOperatorFiltersAircraftCategory',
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
