// import something here
import {
  Loading,

  // optional!, for example below
  // with custom spinner
  QSpinnerBars
} from 'quasar'

// "async" is optional
export default async () => {
  /* This is for Codepen (using UMD) to work */
  const spinner = typeof QSpinnerBars !== 'undefined'
    ? QSpinnerBars
    : Quasar.components.QSpinnerBars // eslint-disable-line
  /* End of Codepen workaround */

  // something to do
  Loading.setDefaults({
    spinner
    // spinnerSize: '80px'
  })
}
