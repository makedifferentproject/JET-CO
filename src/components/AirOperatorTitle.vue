<template>
  <div>
    <base-title
      :title="label"
      class="q-mb-xs"
      style-title="font-weight:600;font-size:28px"
    />
    <div class="q-pl-sm gt-xs">{{$t('refine_your_search')}}</div>
  </div>
</template>

<script>
export default {
  name: 'CompanyListHeaderTitle',
  props: {
    label: {
      type: String,
      required: true
    }
  }
}
</script>
