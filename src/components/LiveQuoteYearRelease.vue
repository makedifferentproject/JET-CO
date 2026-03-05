<template>
  <div>
    <q-select
      filled
      v-model="_value"
      :label="$t('label.yearOfRelease')"
      :options="options"
      clearable
      @input="$emit('input', $event)"
      @update:model-value="$emit('input', $event)"
      :option-label="(item) => $t('label.lessThanYear', {nb: item})"
      emit-value
      :display-value="`${value ? $t('label.lessThanYear', {nb: value}) : $t('label.indifferent')}`"
      color="black"
    />
  </div>
</template>

<script>
export default {
  name: 'LiveQuoteYearRelease',
  props: {
    value: {
    }
  },
  data () {
    return {
      _value:this.value,
      model: null,
      options: [5, 10]
    }
  }
}
</script>

<style>
</style>
