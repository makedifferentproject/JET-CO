<template>
  <div>
    <q-select
      v-model="_value"
      :options="options"
      input-debounce="0"
      :rounded="rounded"
      :outlined="outlined"
      @input="$emit('input', $event)"
      @update:model-value="$emit('input', $event)"
      :option-label="labelize"
      :label="label"
      :option-value="opt => (opt === null ? null : opt)"
      transition-hide="scale"
      transition-show="scale"
      no-error-icon
      :error="error"
      :color="color"
      :label-color="labelColor"
      bg-color="white"
      @filter="onFilter"
      @filter-abort="abortFilterFn"
      :use-input="hasAutoCompletion"
      :clearable="clearable"
      :hide-dropdown-icon="hasAutoCompletion"
      :placeholder="placeholder"
      :hide-bottom-space="hideBottomSpace"
      :use-chips="useChips"
      :dense="dense"
    >
      <template #error>
        <slot name="error"></slot>
      </template>

      <template
        #option="scope"
        v-if="overridenSlots['option']"
      >
        <slot
          name="option"
          :option="scope"
        ></slot>
      </template>
      <template #prepend>
        <slot name="prepend"></slot>
      </template>
      <template
        #selected
        v-if="overridenSlots['selected']"
      >
        <slot name="selected">
          {{ value }}
        </slot>
      </template>
    </q-select>
  </div>
</template>

<script>
import { get, orderBy } from 'lodash'
export default {
  name: 'BaseSelectApiItem',
  props: {
    clearable: {
      type: Boolean,
      default: false
    },
    color: {
      type: String,
      default: 'black'
    },
    dense: {
      type: Boolean,
      default: false
    },
    error: {
      type: Boolean
    },
    fetchItemsPayload: {
      type: [Object, Array],
      required: true,
      validator: function (value) {
        return (!Array.isArray(value) && value.hasOwnProperty('url')) || value.every(e => e.hasOwnProperty('url'))
      }
    },
    hasAutoCompletion: {
      type: Boolean,
      default: false
    },
    hideBottomSpace: {
      type: Boolean,
      default: false
    },
    label: {
      type: String
    },
    labelColor: {
      type: String,
      default: 'black'
    },
    labelProperty: {
      type: String
    },
    orderBy: {
      type: Array
    },
    outlined: {
      type: Boolean,
      default: false
    },
    overridenSlots: {
      default: function () {
        return []
      }
    },
    placeholder: {
      type: String
    },
    rounded: {
      type: Boolean,
      default: false
    },
    useChips: {
      type: Boolean,
      default: false
    },
    value: {
    }
  },
  data () {
    return {
      _value:this.value,
      options: []
    }
  },
  methods: {
    labelize (opt) {
      if (!opt) {
        return ''
      }

      return this.labelProperty ? get(opt, this.labelProperty) : opt
    },
    onFilter (val, update, abort, stateProperty) {
      if (this.hasAutoCompletion) {
        this.autoCompleteFilterFn(val, update, abort, stateProperty)
      } else {
        this.filterFn(val, update, abort, stateProperty)
        // Object.freeze(this.options) // https://quasar.dev/vue-components/select#Render-performance
      }
    },
    autoCompleteFilterFn (val, update, abort, stateProperty) {
      if (val.length < 1) {
        abort()
        return
      }

      if (!Array.isArray(this.fetchItemsPayload)) {
        let payload = {}
        payload.url = this.fetchItemsPayload.url + val

        // console.log('payload auto completion', payload)

        this.resolveOnePromise(payload, update)

        this.$store.dispatch('fetchItems', payload, {
          root: true
        })
          .then(r => {
            // console.log(r)
            update(() => {
              this.options = this.orderBy ? orderBy(r.data['hydra:member'], ...this.orderBy) : r.data['hydra:member']
            })
          })
      } else { // create array of Promise
        let payloads = this.fetchItemsPayload.map(e => {
          return { url: e.url + val }
        })

        // console.log('creating array promises base on: ', payloads)

        this.resolveManyPromises(payloads, update)
      }
    },
    filterFn (val, update, abort, stateProperty) {
      if (this.options.length > 0) {
        // already loaded
        update()
        return
      }

      if (!Array.isArray(this.fetchItemsPayload)) {
        this.resolveOnePromise(this.fetchItemsPayload, update)
      } else {
        this.resolveManyPromises(this.fetchItemsPayload, update)
      }
    },

    abortFilterFn () {
      // // console.log('delayed filter aborted')
    },
    resolveOnePromise (payload, update) {
      this.$store.dispatch('fetchItems', payload, {
        root: true
      })
        .then(r => {
          // console.log(r)
          update(() => {
            this.options = this.orderBy ? orderBy(r.data['hydra:member'], ...this.orderBy) : r.data['hydra:member']
          })
        })
    },
    resolveManyPromises (payload, update) {
      let promises = []

      for (let index = 0; index < payload.length; index++) {
        let p = new Promise((resolve, reject) => {
          return this.$store.dispatch('fetchItems', payload[index], {
            root: true
          })
            .then(r => resolve(r.data))
            .catch(e => reject(e))
        })
        promises.push(p)
      }

      Promise.all(promises)
        .then(r => {
          let data = []
          // console.log('promise all', r)
          for (let index = 0; index < promises.length; index++) {
            data = data.concat(r[index]['hydra:member'])
          }
          // console.log('data', data)
          update(() => {
            this.options = this.orderBy ? orderBy(data, ...this.orderBy) : data
          })
        })
        .catch({})
    }
  }
}
</script>
