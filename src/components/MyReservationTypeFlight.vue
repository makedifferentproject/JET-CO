<template>
  <div>
    <div class="jc-type-flight text-uppercase text-center q-ml-xs">
      <span>{{ label }}</span>
    </div>
  </div>
</template>

<script>
export default {
  name: 'MyReservationTypeFlight',
  props: {
    label: {
      type: String,
      required: true
    }
  }
}
</script>

<style scoped lang="stylus">@require '../css/app.styl';
.jc-type-flight {
  border: 1px solid black;
  border-radius: 12px;
  padding: 0.3rem 1rem;
  max-width: 200px;

  @media screen and (max-width: $breakpoint-xs) {
    font-size: 0.6rem;
    border-radius: 7px;
  }
}
</style>
