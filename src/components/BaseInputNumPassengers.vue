<template>
  <div class="q-pt-lg">
    <div class="row items-center q-gutter-md">
      <q-item-label class="text-uppercase q-ml-xl">{{
        $t("label.passengers")
      }}</q-item-label>
    </div>

    <q-slider
      ref="appfield"
      v-model="value"
      :model-value="value"
      @input="$emit('input', $event)"
      @update:model-value="$emit('input', $event)"
      :min="1"
      :max="max"
      :step="1"
      label
      snap
      label-always
      class=""
      color="jc-black"
    />
  </div>
</template>

<script>

export default {
  name: 'BaseInputNumPassengers',
  data () {
    return {
      value: this.numPassengers
    }
  },
  props: {
    numPassengers: {
      type: Number,
      required: true
    },
    max: {
      type: Number,
      default () {
        return 50
      }
    }
  },
  mounted () {
    this.value = this.numPassengers
  }
}
</script>

<style scoped lang="stylus">@require '../css/app.styl';
.jc-icon
  width $fs-icon-width
</style>
