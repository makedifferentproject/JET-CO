<template>
  <div
    class="row  jc-datetime"
    ref="appfield"
  >
    <base-input-date
      :model="dateV"
      :label="labelDate"
      @input="dateV = $event"
      @update:model-value="dateV = $event"
      :datetimeError="datetimeError"
      :datetimeErrorMessage="datetimeErrorMessage"
      :allowedDatesFn="allowedDatesFn"
      :from="from"
      :readOnly="readOnly"
      :disable="disable"
    >
    </base-input-date>

    <base-input-time
      :model="time"
      :label="labelTime"
      @input="time = $event"
      @update:model-value="time = $event"
      :datetimeError="datetimeError"
      :readOnly="readOnly"
      :disable="disable"
    ></base-input-time>
  </div>
</template>

<script>
import validateField from 'mixins/validateFieldMixin'
import { date } from 'quasar'
import { useI18n } from 'vue-i18n'
import DateTiFyMixin from 'mixins/dateTiFyMixin'

export default {
  mixins: [
    DateTiFyMixin,
    validateField
  ],
  props: {
    labelDate: {
      type: String,
      required: true
    },
    labelTime: {
      type: String,
      required: true
    },
    model: {
      required: true
    },
    lessThan: {
      required: false,
      default () {
        return null
      }
    },
    greaterThan: {
      required: false,
      default () {
        return null
      }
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
  created(){
    if(typeof this.$d != "undefined"){
      const {d} = useI18n()
      this.$d = d
    }
  },
  methods: {
    setInputData () {
      if (this.model) {
        this.dateV = date.formatDate(this.model, 'YYYY/MM/DD')
        this.time = date.formatDate(this.model, 'HH:mm')
      }
    },
    validate () {
      return this.datetimeError
    },
    resetErrorDatetime () {
      this.datetimeError = false
      this.datetimeErrorMessage = null
    },
    setDatetime () {
      this.resetErrorDatetime()
      if (this.dateV && this.time) {
        // // console.log(this.dateV, 'dateV')
        // // console.log(this.time, 'timeV')
        this.datetime = new Date(`${this.dateV} ${this.time}`)
        this.validateDatetime()
        if (!this.datetimeError) {
          // this.$emit('input', this.datetime)
          this.$emit('input', this.dateV + ' ' + this.time)
        }
      } else {
        this.datetime = null
      }
    },
    greaterThanOrEqualToToday () {
      return new Date(this.datetime) >= new Date()
    },
    isLessThan () {
      if (this.datetime && this.lessThan) {
        if (date.getDateDiff(new Date(this.datetime), this.dateTiFy(this.lessThan), 'seconds') >= 0) {
          return false
        }
      }
      return true
    },
    isGreaterThan () {
      if (this.datetime && this.greaterThan) {
        if (date.getDateDiff(this.datetime, this.dateTiFy(this.greaterThan), 'seconds') <= 0) {
          return false
        }
      }
      return true
    },
    setDatetimeError (payload) {
      this.datetimeError = payload.datetimeError
      this.datetimeErrorMessage = payload.datetimeErrorMessage
      if (payload.datetimeError) {
        this.$store.commit('mutate', {
          property: 'emptyLegs.errors',
          value: true
        })
      }
    },
    validateDatetime () {
      if (this.time && this.dateV) {
        if (!(this.datetime instanceof Date) && !isNaN(this.datetime)) {
          this.setDatetimeError({ datetimeError: true, datetimeErrorMessage: this.$t('validators.format_datetime_required') })
        } else if (!this.greaterThanOrEqualToToday()) {
          let today = new Date()
          let todayTranslated = this.$d(today, 'long')
          this.setDatetimeError({ datetimeError: true, datetimeErrorMessage: this.$t('validators.date_more_than', { date: todayTranslated }) })
        } else if (!this.isLessThan()) {
          let dateTranslated = this.$d(this.dateTiFy(this.lessThan), 'long')
          this.setDatetimeError({ datetimeError: true, datetimeErrorMessage: this.$t('validators.date_less_than', { date: dateTranslated }) })
        } else if (!this.isGreaterThan()) {
          let dateTranslated = this.$d(this.dateTiFy(this.greaterThan), 'long')
          this.setDatetimeError({ datetimeError: true, datetimeErrorMessage: this.$t('validators.date_more_than', { date: dateTranslated }) })
        }
      }
    }
  },
  watch: {
    time () {
      this.setDatetime()
    },
    dateV () {
      this.setDatetime()
    },
    model: {
      immediate: true,
      handler: 'setInputData'
    }
  },
  data () {
    return {
      time: null,
      dateV: null,
      datetime: null,
      datetimeError: false,
      datetimeErrorMessage: null
    }
  },
  created () {
    this.$bus.on('validate_fields', () => {
      this.resetErrorDatetime()
      if (this.datetime) {
        this.validateDatetime()
      }
    })
  }
}
</script>
