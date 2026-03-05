<template>
  <div class="relative-position" @click="$emit('click')">
    <q-card v-ripple:grey>
      <q-img
        :src="imageSrc"
        :ratio="16 / 9"
        :srcset="imageSrcset"
        sizes="(max-width: 1024px) 50vw,
            (max-width: 1300px) 33vw,
            25vw"
      />
      <div
        class="bg-jc-yellow text-black text-uppercase text-weight-bold text-caption text-uppercase ltsp-sm text-center ellipsis q-px-xs caption"
        v-if="label"
      >
        {{ label }}
      </div>
    </q-card>
    <slot />
  </div>
</template>

<script>
export default {
  name: 'BasicCardItem',
  props: {
    label: {
      type: String
    },
    imageSrc: {
      type: String
    },
    imageSrcset: {
      type: String
    }
  }
}
</script>

<style lang="stylus" scoped>@require '../css/app.styl';
.caption {
  padding-top: 2px;
}
</style>
