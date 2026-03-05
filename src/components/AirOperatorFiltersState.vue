<template>
  <base-select-api-item
    dense
    :fetch-items-payload="fetchItemsPayload"
    hide-bottom-space
    label-color="grey-9"
    label-property="translations.en.name"
    :order-by="[orderByAttr, 'ASC']"
    :overridenSlots="{ 'selected': true, 'option': true }"
    :label="$t('search_by_state')"
    :value="value"
    @input="$emit('input', $event)"
    @update:model-value="$emit('input', $event)"
  >
    <template v-slot:prepend>
      <q-icon name="location_searching" />
    </template>

    <template #selected>
      <div
        v-if="value && value['@type'] === 'Country'"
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
      <div
        v-else-if="value && value['@type'] === 'AddressRegion'"
        class="flex items-center q-gutter-x-sm"
      >
        <div>
          <q-icon
            :name="'img:' + getFlag(value.country.code)"
            size="1.1rem"
          />
        </div>
        <div>
          {{value.name}} ({{value.country.code}})
        </div>
      </div>
    </template>
    <template v-slot:option="scope">
      <q-item
        v-bind="scope.option.itemProps"
        v-on="scope.option.itemEvents"
      >
        <q-item-section v-if="scope.option.opt['@type'] === 'Country'">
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
        <q-item-section v-else>
          <div class="flex items-center q-gutter-x-sm">
            <div>
              <q-icon
                :name="'img:' + getFlag(scope.option.opt.country.code)"
                size="1.1rem"
              />
            </div>
            <div>
              {{scope.option.opt.name}} ({{$transFromApi(scope.option.opt.country,'name')}})
            </div>
          </div>
        </q-item-section>
      </q-item>
    </template>
  </base-select-api-item>
</template>

<script>
export default {
  name: 'AirOperatorFiltersState',
  props: {
    value: {
      required: true
    },
    fetchItemsPayload: {
      type: Array,
      required: true
    }
  },
  methods: {
    getFlag (code) {
      return process.env.API_URL + '/static/flags/1x1/' + code.toLowerCase() + '.svg'
    }
  },
  computed: {
    orderByAttr () {
      let lang = this.$i18n.locale === 'en-us' ? 'en' : this.$i18n.locale
      return `translations[${lang}]name`
    }
  }
}
</script>

<style lang="stylus" scoped>@require '../css/app.styl';
:deep(.q-field--outlined .q-field__control:before) {
  border: none;
}
</style>
