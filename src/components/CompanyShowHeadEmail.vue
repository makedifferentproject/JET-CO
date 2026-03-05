<template>
 <div class="flex q-gutter-x-md items-center no-wrap">
    <q-icon
      name="email"
      class="icon"
    />
    <a
      :href="'mailto:' + email"
      class="text-black link"
    >Email</a>
 </div>
</template>

<script>
export default {
  name: 'ComponentShowHeadEmail',
  props: {
    email: {
      type: String,
      required: true
    }
  }
}
</script>

<style lang="stylus" scoped>@require '../css/app.styl';
.icon
  font-size: 18px;

.link
  text-decoration none
</style>
