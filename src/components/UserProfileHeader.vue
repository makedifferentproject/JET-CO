<template>
  <div class="flex items-center">
    <div class="">
      <q-img
        src="/statics/user-account.svg"
        class="float-right img"
      />
    </div>
    <div class="">
      <div class="text-h4">{{ $t("label.hello") }}</div>
      <div v-if="label">{{label}}</div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'UserProfileHeader',
  props: {
    label: {
      type: String
    }
  }
}
</script>

<style module lang="stylus">
.img {
  width: 65px;
  margin-right: 15px;
}
</style>
