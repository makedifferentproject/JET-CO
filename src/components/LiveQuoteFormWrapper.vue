<template>
  <div>
    <form @submit.prevent>
      <slot />
    </form>
  </div>
</template>

<script>
export default {
  name: 'LiveQuoteFormWrapper',
  data () {
    return {}
  }
}
</script>
