<template>

  <div class="flex flex-center q-gutter-x-sm">

    <span class="text-body1">Powered by</span>
    <router-link
      target="_blank"
      :to="{name: 'homepage'}"
    >
      <q-img
        src="/statics/logo/black_logo.png"
        width="90px"
      />
    </router-link>
  </div>

</template>

<script>
export default {
  name: 'WidgetPoweredBy',
  data () {
    return {}
  }
}
</script>
