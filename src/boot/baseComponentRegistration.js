// const requireComponent = require.context('components', false, /Base[\w]+\.vue$/) // require the base components in the components directory.
// // const requireComponent = import.meta.glob('./components/Base*.vue'); // require the base components in the components directory.

// export default async ({ Vue }) => {
//   requireComponent.keys().forEach(fileName => {
//     const componentConfig = requireComponent(fileName)
//     const componentName = fileName.replace(/^\.\//, '').replace(/\.vue/, '')

//     Vue.component(componentName, componentConfig.default || componentConfig) // register globally the base components in the Vue instance
//   })
// }


import { defineBoot } from '#q-app/wrappers'


export default defineBoot(async ({ app }) => {

  // VUE3 2025 : Charger les fichiers Base pour ne pas avoir à les appeler dans le reste du code
  const components = [
    "BaseAircraftDetails.vue",
    "BaseAircraftDetailsPhotoGallery.vue",
    "BaseBannerFallback.vue",
    "BaseCheckbox.vue",
    "BaseCompanyDetailsDialog.vue",
    "BaseInput.vue",
    "BaseInputDate.vue",
    "BaseInputDateTime.vue",
    "BaseInputEmail.vue",
    "BaseInputNumPassengers.vue",
    "BaseInputPassword.vue",
    "BaseInputsPasswordsRepeated.vue",
    "BaseInputTime.vue",
    "BaseLeg.vue",
    "BaseLegDuration.vue",
    "BaseLegIconAircraft.vue",
    "BaseLegLogoCompany.vue",
    "BaseLegPrice.vue",
    "BasePageScroller.vue",
    "BaseSelectApiItem.vue",
    "BaseSelectCountry.vue",
    "BaseTitle.vue",
    "BaseToggle.vue"
  ];

  for (const fileName of components) {
    const module = await import(`src/components/${fileName}`);
    const component = module.default || module;
    app.component(component.name, component);
  }
});
