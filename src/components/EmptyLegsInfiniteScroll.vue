<template>
  <q-infinite-scroll
    @load="onLoad"
    ref="infiniteScroll"
    v-if="legs.length > 0"
  >
    <empty-leg
      :leg="leg"
      v-for="leg in legs"
      :key="leg.id"
      class="q-my-md"
      @reserve="$router.push({ name: 'empty_legs_reserve', params: { id: $event } })"
    > </empty-leg>

    <template v-slot:loading>
      <div class="row justify-center q-my-md">
        <q-spinner-dots
          color="black"
          size="40px"
        ></q-spinner-dots>
      </div>
    </template>
  </q-infinite-scroll>
</template>

<script>
import EmptyLeg from 'components/EmptyLeg'

export default {
  name: 'EmptyLegsInfiniteScroll',
  props: {
    legs: {
      type: Array,
      required: true
    }
  },
  components: {
    EmptyLeg
  },
  methods: {
    onLoad (index, done) {
      if (index >= 1) {
        if (this.$store.state.emptyLegs.view['hydra:next']) {
          this.$store.dispatch('fetchItems', {
            url: this.$store.state.emptyLegs.view['hydra:next'],
            commits: {
              'emptyLegs.view': 'hydra:view'
            }
          })
            .then(r => {
              this.$store.commit('pushDataInArray', {
                arrayProperty: 'emptyLegs.all',
                data: r.data['hydra:member']
              })
              done()
            })
            .catch(() => { })
        } else {
          this.$refs.infiniteScroll.stop()
        }
      }
    }
  }
}
</script>
