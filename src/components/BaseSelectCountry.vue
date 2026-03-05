<template>
  <div>
    <base-select-api-item
      :value="value"
      :error="error"
      @input="$emit('input', $event)"
      @update:model-value="$emit('input', $event)"
      :fetch-items-payload="{ url: '/api/countries?pagination=false&translations.name='}"
      labelProperty="translations.en.name"
      :order-by="['translations.en.name', 'ASC']"
      :label="label"
      :hasAutoCompletion="true"
      clearable
      :overridenSlots="{ 'selected': true, 'option': true }"
    >

      <template #error>
        <slot name="error" />
      </template>

      <template #selected>
        <div
          v-if="value"
          class="flex items-center q-gutter-x-sm"
        >
          <div>
            <q-icon
              :name="'img:' + getFlag(value.code)"
              size="1.1rem"
            />
          </div>
          <div>
            {{$transFromApi(value,'name')}}
          </div>
        </div>
      </template>
      <template v-slot:option="scope">
        <q-item
          v-bind="scope.option.itemProps"
          v-on="scope.option.itemEvents || {}"
        >
          <q-item-section>
            <div class="flex items-center q-gutter-x-sm">
              <div>
                <q-icon
                  :name="'img:' + getFlag(scope.option.opt.code)"
                  size="1.1rem"
                />
              </div>
              <div>
                {{$transFromApi(scope.option.opt,'name')}}
              </div>
            </div>
          </q-item-section>
        </q-item>
      </template>
    </base-select-api-item>
  </div>
</template>

<script>
export default {
  name: 'BaseSelectCountry',
  props: {
    label: {
      type: String
    },
    value: {
      required: true
    },
    error: {
      type: Boolean,
      default: false
    }
  },
  methods: {
    getFlag (code) {
      if(!code) return "";
      return process.env.API_URL + '/static/flags/1x1/' + code.toLowerCase() + '.svg'
    }
  },
  computed: {
    defaultLabel () {
      return this.$t('label.nationality')
    }
  }
}
</script>
