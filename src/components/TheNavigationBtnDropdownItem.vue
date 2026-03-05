<template>
  <q-item
    clickable
    :to="to"
    active-class="bg-grey-2 text-black"
  >
    <q-item-section
      avatar
      v-if="icon"
    >
      <q-avatar :icon="icon" />
    </q-item-section>
    <q-item-section>
      <q-item-label
        class="text-uppercase ltsp-sm"
        style="font-size:11px"
      >{{label}}
      </q-item-label>
    </q-item-section>
  </q-item>
</template>

<script>
export default {
  name: 'TheNavigationBtnDropdopwnItem',
  props: {
    to: {
      type: [Object, String],
      required: true
    },
    label: {
      type: String,
      required: true
    },
    icon: {
      type: String
    }
  }
}
</script>
