<template>
  <q-btn
    class="btn"
    :to="to"
    :label="label"
    text-color="dark"
    :color="active ? 'primary' : 'white'"
    unelevated
    no-caps
    :icon="'img:/statics/' + icon"
  />
</template>

<script>
export default {
  name: 'MapTabsItem',
  props: {
    to: {
      type: [Object],
      required: true
    },
    label: {
      type: String,
      required: true
    },
    icon: {
      type: String,
      required: true
    }
  },
  computed: {
    active () {
      return this.$route.name === this.to.name
    }
  }
}
</script>

<style lang="stylus" scoped>@require '../css/app.styl';
.btn {
  font-size: 0.8rem;
  border-bottom-left-radius: 0px;
  border-bottom-right-radius: 0px;

  @media screen and (max-width: 430px) {
    font-size: 0.7rem;
  }
}

:deep(.q-btn--active) {
  background: red;
}

:deep(.q-icon) {
  @media screen and (max-width: 430px) {
    // display: none;
    margin-right: 7px;
  }
}
</style>
