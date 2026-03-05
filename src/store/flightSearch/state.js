import initialState from './initialState.js'
export default () => ({
  ...JSON.parse(JSON.stringify(initialState))
})
