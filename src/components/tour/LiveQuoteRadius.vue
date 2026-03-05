<template>
<div>
	<!-- :value="value" -->
    <q-select
    v-model="_value"
    :options="rayons"
    option-value="id"
    option-label="name"
    hide-bottom-space
    @input="$emit('input', $event)"
    @update:model-value="$emit('input', $event)"
    :label="$t('label.radius')"
    use-chips
    class="radiusField"
    >
    <template v-slot:prepend>
      <q-icon
        name="img:/statics/radius.svg"
        size="20px"
		style="font-weight: 700; margin-left: 10px;margin-right: 6px;"
      />
    </template>
	</q-select>
</div>
</template>

<script>
export default {
  data () {
    return {
      _value: this.value,
      rayons: [
        { 'id': 1, 'name': '25 miles', 'value': 1 },
        { 'id': 2, 'name': '50 miles', 'value': 2 },
        { 'id': 3, 'name': '100 miles', 'value': 3 },
        { 'id': 4, 'name': '200 miles', 'value': 4 },
        { 'id': 5, 'name': '500 miles', 'value': 5 }
      ]
    }
  },
  name: 'LiveQuoteRadius',
  props: {
    value: {
      required: true
    }
  }
}
</script>
<style>
.radiusField .q-field__control{
  height: 56px !important;
}
</style>
