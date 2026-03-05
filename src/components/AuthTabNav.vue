<template>
  <q-btn
    rounded
    :color="active ? 'jc-black' : 'white'"
    :text-color="active ? 'jc-yellow' : 'jc-black'"
    :label="label"
    @click="$emit('click')"
    class="q-px-sm ltsp-sm"
    dense
    size="12px"
  />
</template>

<script>
export default {
  name: 'AuthTab',
  props: {
    active: {
      type: Boolean
    },
    label: {
      type: String,
      required: true
    }

  }
}
</script>
