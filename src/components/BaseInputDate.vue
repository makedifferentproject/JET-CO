<template>
  <div
    class="col-9"
    @click="showInput"
  >
    <q-input
      square
      v-model="dateV"
      mask="date"
      ref="dateInput"
      :rules="[val => !!val || this.$t('validators.required'), 'date']"
      class="jc-date relative-position"
      :error="datetimeError"
      :error-message="datetimeErrorMessage"
      :label="label"
      color="black"
      hide-bottom-space
      no-error-icon
      @input="$emit('input', $event)"
      @update:model-value="$emit('input', $event)"
      :readonly="readOnly"
      :disable="disable"
    >
      <template v-slot:prepend>
        <div>
          <q-popup-proxy
            ref="qDateProxy"
            transition-show="scale"
            transition-hide="scale"
          >
            <q-date
              v-model="dateV"
              :options="allowedDates"
              @update:model-value="onInputQDateProxy"
              text-color="jc-black"
              />
              <!-- @input="onInputQDateProxy($event)" -->
          </q-popup-proxy>
        </div>
        <q-img
          :src="icon"
          class="jc-icon cursor-pointer"
          :class="{ from: from }"
        />
      </template>
    </q-input>
  </div>
</template>

<script>
import validateField from 'mixins/validateFieldMixin'
export default {
  name: 'BaseInputDate',
  mixins: [
    validateField
  ],
  props: {
    label: {
      type: String,
      required: true
    },
    model: {
      required: true
    },
    datetimeError: {
      type: Boolean,
      default () {
        return false
      }
    },
    datetimeErrorMessage: {
      type: String
    },
    allowedDatesFn: {
      type: Function
    },
    from: {
      type: Boolean,
      default () {
        return false
      }
    },
    readOnly: {
      type: Boolean,
      default () {
        return false
      }
    },
    disable: {
      type: Boolean,
      default () {
        return false
      }
    }
  },
  data () {
    return {
      dateV: null,
      yesterday: null
    }
  },
  methods: {
    allowedDates (date) {
      if (this.allowedDatesFn && !this.allowedDatesFn(date)) {
        return false
      }
      let dateFormatted = new Date(date)
      return this.yesterday < dateFormatted
    },
    onInputQDateProxy (event) {
      // // console.log("DATE INPUT:",event);

      this.$emit('input', event)
      this.$refs.qDateProxy.hide()
    },
    showInput () {
      if (this.readOnly || this.disable) {
        return
      }
      this.$refs.qDateProxy.show()
    }
  },
  watch: {
    model () {
      this.dateV = this.model
    }
  },
  mounted () {
    this.dateV = this.model

    let d = new Date()
    this.yesterday = d.setDate(d.getDate() - 1)
  },
  computed: {
    icon () {
      return this.from ? '/statics/departure.svg' : '/statics/return.svg'
    }
  }
}
</script>

<style scoped lang="stylus">
.jc-icon {
  width: $fs-icon-width;

  &.from {
    width: 14px !important;
    margin-left: 3px;
    margin-right: 5px;
  }
}
</style>
