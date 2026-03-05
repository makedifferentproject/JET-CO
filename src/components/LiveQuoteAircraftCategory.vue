<template>
  <base-select-api-item
    dense
    :fetch-items-payload="{
      url: '/api/aircraft_categories?pagination=false'
    }"
    hide-bottom-space
    :label="$t('aircraft.aircraftCategory.name')"
    label-property="name"
    outlined
    rounded
    use-chips
    :value="value"
    @input="$emit('input', $event)"
    @update:model-value="$emit('input', $event)"
    style="min-width:220px"
  >
    <template v-slot:prepend>
      <q-icon
        name="img:/statics/gear.svg"
        size="18px"
      />
    </template>
  </base-select-api-item>
</template>

<script>
export default {
  name: 'LiveQuoteAircraftCategory',
  props: {
    value: {
      required: true
    }
  }
}
</script>
