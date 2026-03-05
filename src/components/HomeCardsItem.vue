<template>
  <div class="relative-position">
    <div
      class="bg-jc-black cursor-pointer text-center flex flex-center card"
      @click="$emit('click')"
      v-ripple:primary
    >
      <div>
        <p class="text-uppercase ltsp-md text-jc-yellow q-px-md q-my-sm">
          {{ title }}
        </p>
        <div class="q-mt-sm">
          <img
            :src="`/statics/${imageName}`"
            class="image"
            :style="styleImage"
            :alt="title"
          />
        </div>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'HomeCardsItem',
  props: {
    title: {
      type: String,
      required: true
    },
    imageName: {
      type: String,
      required: true
    },
    styleImage: {
      type: String,
      default: 'max-width:40px'
    }
  }
}
</script>

<style lang="stylus" scoped>@require '../css/app.styl';
$width = 160px;

.card {
  border-radius: 20px;
  width: $width;
  height: $width;
  max-width: 100%;
}
</style>
