<template>
  <div class="flex q-gutter-x-md items-center no-wrap">
    <q-icon
      name="img:/statics/phone.svg"
      class="icon"
    />
    <a
      :href="`tel:${phoneNumber}`"
      class="text-black non-selectable link"
    >{{ phoneNumber }}</a>
  </div>
</template>

<script>
export default {
  name: 'CompanyShowHeadPhone',
  props: {
    phoneNumber: {
      type: String,
      required: true
    }
  }
}
</script>

<style lang="stylus" scoped>@require '../css/app.styl';
.icon {
  font-size: 18px;
}

.link {
  text-decoration: none;
}
</style>
