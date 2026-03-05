import queryString from 'query-string'
import { set } from 'lodash'

export default function (currentRoute) {
  // // console.log('full path', currentRoute.fullPath)

  let queries = currentRoute.query
  if(typeof queryString.parseUrl != "undefined"){
    queries = queryString.parseUrl(currentRoute.fullPath, { parseBooleans: true, parseNumbers: true, arrayFormat: 'bracket' }).query
  }
  // let legs = []
  queries.legs = []
  for (const key in queries) {
    if (key.indexOf('legs[') !== -1) {
      let k = key
      let v = queries[key]
      delete queries[key]
      // // console.log(k, v)
      set(queries, k, v)
    }
  }

  return queries
}
