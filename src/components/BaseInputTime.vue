<template>
  <q-select
    v-model="time"
    :options="options"
    hide-dropdown-icon
    hide-bottom-space
    ref="timeInput"
    class="col-3 q-pl-sm jc-time relative-position"
    no-error-icon
    :error="datetimeError"
    :rules="[val => !!val || this.$t('validators.required'), 'time']"
    @input="$emit('input', $event)"
    @update:model-value="$emit('input', $event)"
    :readonly="readOnly"
    color="black"
    :disable="disable"
  >
    <template
      v-slot:after
      v-if="!time"
    >
      <q-img
        class="jc-icon absolute-center cursor-pointer q-ml-xs"
        src="/statics/time.svg"
        @click="$refs.timeInput.showPopup()"
      />
    </template>
  </q-select>
</template>

<script>
import validateField from 'mixins/validateFieldMixin'
export default {
  name: 'BaseInputTime',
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
      time: null,
      options: [
      ]
    }
  },
  mounted () {
    this.time = this.model
    for (let i = 0; i <= 24; i++) {
      for (let j = 0; j < 60; j += 15) {
        if (i < 24) {
          let str = ''
          if (i < 10) {
            str += '0'
          }
          str += i + ':'
          if (j < 10) {
            str += '0'
          }
          str += j
          this.options.push(str)
        }
      }
    }
  },
  watch: {
    model () {
      this.time = this.model
    }
  }
}
</script>

<style scoped lang="stylus">@require '../css/app.styl';
.jc-time {
  :deep(.q-field__native) {
    justify-content: center;

    span {
      display: block;
    }
  }

  :deep(.q-field__after) {
    padding-left: 0;
  }

  .jc-icon {
    width: $fs-icon-width;
  }
}
</style>
