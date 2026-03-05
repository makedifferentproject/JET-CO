<template>
  <q-btn
    :loading="isDeleting"
    round
    color="negative"
    outline
    icon="close"
    size="sm"
    @click="deleteFavorite()"
    class="jc-btn"
  >
  </q-btn>
</template>

<script>
export default {
  name: 'MyFavoriteItemDeleteBtn',
  props: {
    iri: {
      type: String,
      required: true
    }
  },
  data () {
    return {
      isDeleting: false
    }
  },
  methods: {
    deleteFavorite () {
      this.isDeleting = true
      this.$store.dispatch('editItem', {
        url: this.iri,
        payload: {
          isFavorite: false
        },
        commit: {
          method: 'favorite/deleteFavorite',
          payload: this.iri
        }
      })
        .then(() => {
          this.isDeleting = false
        })
        .catch(() => {
          this.isDeleting = false
          this.$bus.emit('notifyError')
        })
    }
  }
}
</script>

<style scoped lang="stylus">@require '../css/app.styl';
.jc-btn
  border-width 2px
</style>
