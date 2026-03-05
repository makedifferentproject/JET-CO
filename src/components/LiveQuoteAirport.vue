<template>
  <q-select
    ref="appfield"
    transition-hide="scale"
    transition-show="scale"
    :label="label"
    v-model="_model"
    :options="options"
    clear-icon="close"
    clearable
    color="black"
    no-error-icon
    @input="$emit('input', $event)"
    @update:model-value="$emit('input', $event)"
    use-input
    input-debounce="0"
    option-label="name"
    :option-value="opt => (opt === null ? null : opt)"
    hide-dropdown-icon
    hide-bottom-space
    :error="hasErrorFromApiDecorated"
    :error-message="getErrorFromApi(pathErrorApi)"
    @filter="filterFn"
    :rules="[val => !!val || this.$t('validators.required'), differentThan]"
    class="relative-position"
    :behavior="$q.platform.is.ios === true ? 'dialog' : 'menu'"
  >
    <template #prepend>
      <q-img
        :src="icon"
        class="jc-icon"
        @click.stop
      />
    </template>
    <template #no-option>
      <q-item>
        <q-item-section class="text-grey">
          {{ $t('no_result') }}
        </q-item-section>
      </q-item>
    </template>
    <template #selected-item="scope">
      <live-quote-airport-item
        :airport="scope.opt"
        v-if="scope.opt"
      />
    </template>

    <template #option="scope">
      <q-item
        v-bind="scope.itemProps"
        v-on="scope.itemEvents"
      >
        <q-item-section>
          <live-quote-airport-item :airport="scope.opt" />
        </q-item-section>
      </q-item>

    </template>
  </q-select>
</template>

<script>
import validateField from 'mixins/validateFieldMixin'
import errorsApiMixin from 'mixins/errorsApiMixin'

import LiveQuoteAirportItem from 'components/LiveQuoteAirportItem'

export default {
  name: 'LiveQuoteAirport',
  mixins: [
    validateField,
    errorsApiMixin
  ],
  components: {
    LiveQuoteAirportItem
  },
  data(){
    return {
      _model: this.model,
      options: [],
      timeoutID: null
    }
  },
  props: {
    model: {
      type: Object
    },
    label: {
      required: true,
      type: String
    },
    from: {
      type: Boolean,
      default () {
        return false
      }
    },
    typeAircraft: {
      required: true,
      type: String
    },
    cmpAirport: {
      type: Object
    },
    pathErrorApi: {
      type: String
    }
  },
  computed: {
    type () {
      switch (this.typeAircraft) {
        case 'private_jet':
          // return null
          return '1..5'
        default:
          return null
      }
    },
    hasErrorFromApiDecorated () {
      if (this.$store.state.flightSearch.lastSearch && this.$store.state.flightSearch.currentTab === this.$store.state.flightSearch.lastSearch.typeFlight) {
        return this.hasErrorFromApi(this.pathErrorApi)
      }
      return false
    },
    icon () {
      return this.from ? '/statics/from.svg' : '/statics/to.svg'
    }
  },
  methods: {
    appendCode (code) {
      return code ? '(' + code + ')' : ''
    },
    differentThan () {
      if (this.cmpAirport) {
        return this.cmpAirport.id !== this.model.id || this.$t('validators.airportsDifferent')
      }
      return true
    },
    filterFn (val, update, abort, stateProperty) {
      if (val.length < 1) {
        abort()
        return
      }

      clearTimeout(this.timeoutID);
      this.timeoutID = setTimeout(()=>{
        this.$store.dispatch('flightSearch/getAirportOptions', { val: val, type: this.type })
        .then((r) => {
          update(() => {
            // console.log(r, 'data')
            this.options = r
          })
        })
        .catch(() => { })

      }, 300)
    }
  }
}
</script>

<style scoped lang="stylus">@require '../css/app.styl';
.jc-icon {
  width: $fs-icon-width;
}
</style>
