<template>
  <div>
    <q-option-group
      v-model="values"
      :options="options"
      color="jc-yellow"
      type="toggle"
      @input="$emit('input', values)"
      @update:model-value="$emit('input', values)"
    />
  </div>
</template>

<script>
import { cloneDeep } from 'lodash'
export default {
  name: 'FlightSearchFormAircraftServicesInput',
  props: {
    model: {
      type: Array,
      required: true
    }
  },
  data () {
    return {
      values: []
    }
  },
  computed: {
    aircraftServices () {
      let all = cloneDeep(this.$store.state.flightSearch.aircraftServices)
      return all.sort((a, b) => {
        let aFormatted = this.$transFromApi(a, 'label').toLowerCase()
        let bFormated = this.$transFromApi(b, 'label').toLowerCase()
        return aFormatted.localeCompare(bFormated)
      })
    },
    options () {
      let r = []
      for (let i = 0; i < this.aircraftServices.length; i++) {
        r.push({
          label: this.$transFromApi(this.aircraftServices[i], 'label'),
          value: '/api/aircraft_services/' + this.aircraftServices[i]['id']
        })
      }
      return r
    }
  },
  created () {
    // console.log('aircraft services input created hook')
    this.$store.dispatch('fetchItems', {
      url: '/api/aircraft_services?pagination=false',
      commits: {
        'flightSearch.aircraftServices': 'hydra:member'
      }
    })
      .catch({})
  },
  mounted () {
    this.values = this.model
  }
}
</script>
