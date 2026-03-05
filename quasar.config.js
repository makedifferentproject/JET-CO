// Configuration for your app
// https://v2.quasar.dev/quasar-cli-webpack/quasar-config-file

import { defineConfig } from '#q-app/wrappers'
// import { VueLoaderPlugin } from 'vue-loader'
import path from 'path'

export default defineConfig((ctx) => {
  return {
    eslint: {
      // fix: true,
      // include: [],
      // exclude: [],
      // cache: false,
      // rawEsbuildEslintOptions: {},
      // rawWebpackEslintPluginOptions: {},
      warnings: false,
      errors: false
    },

    // https://v2.quasar.dev/quasar-cli-webpack/prefetch-feature
    preFetch: true,

    // app boot file (/src/boot)
    // --> boot files are part of "main.js"
    // https://v2.quasar.dev/quasar-cli-webpack/boot-files
    boot: [
      'i18n',
      'booter',
      'bus',
      'axios',
      'baseComponentRegistration',
      'filters/transFromApi',
      'filters/convertPriceTo',
      // {
      //   path: 'gmap-vue/v3',
      //   server: false
      // },
      // 'gmap-vue',
      'loading-defaults',
      'notify-defaults',
      'quasar-lang-pack',
      // 'vue-lazyload',
      // 'vuelidate'
    ],

    // https://v2.quasar.dev/quasar-cli-webpack/quasar-config-file#css
    css: [
      'app.styl',
    ],

    // https://github.com/quasarframework/quasar/tree/dev/extras
    extras: [
      // 'ionicons-v4',
      // 'mdi-v7',
      // 'fontawesome-v6',
      // 'eva-icons',
      // 'themify',
      // 'line-awesome',
      // 'roboto-font-latin-ext', // this or either 'roboto-font', NEVER both!

      // 'roboto-font', // optional, you are not bound to it
      'material-icons', // optional, you are not bound to it
    ],

    // Full list of options: https://v2.quasar.dev/quasar-cli-webpack/quasar-config-file#build
    build: {
      publicPath: '/',
      vueRouterMode: 'history', // available values: 'hash', 'history'
      scopeHoisting: true,
      vueLoaderOptions: {
        css: {
          modules: {
            scopeBehaviour: 'local' // Activer CSS Modules localement
          }
        }
        // ,
        // compilerOptions: {
        //   isCustomElement: tag => ['base-select-api-item'].includes(tag) // Exemple de règle pour ignorer les balises
        // }
      },
      // webpackTranspile: false,

      // Add dependencies for transpiling with Babel (Array of string/regex)
      // (from node_modules, which are by default not transpiled).
      // Applies only if "webpackTranspile" is set to true.
      // webpackTranspileDependencies: [],

      esbuildTarget: {
        browser: [ 'es2022', 'firefox115', 'chrome115', 'safari14' ],
        node: 'node20'
      },

      // rtl: true, // https://quasar.dev/options/rtl-support
      // showProgress: false,
      // gzip: true,
      // analyze: true,

      // Options below are automatically set depending on the env, set them if you want to override
      // extractCSS: false,

      // https://v2.quasar.dev/quasar-cli-webpack/handling-webpack
      // "chain" is a webpack-chain object https://github.com/sorrycc/webpack-chain
      // chainWebpack (/* chain, { isClient, isServer } */) {}


      // chainWebpack (chain) {
      //   chain.resolve.alias
      //     .set('components', path.resolve(__dirname, 'src/components'))
      // },


      extendWebpack (cfg) {
        // cfg.module.rules.push({
        //   enforce: 'pre',
        //   test: /\.(js|vue)$/,
        //   loader: 'eslint-loader',
        //   exclude: /node_modules/,
        // })

        cfg.output = {
          ...cfg.output,
          publicPath: '/',
          // filename: '[name].js',
          // chunkFilename: '[name].js'
        }

        // cfg.plugins.push(new VueLoaderPlugin());
        cfg.optimization.splitChunks = false;
        cfg.optimization.runtimeChunk = false;

        // cfg.module.rules.push({
        //   test: /\.(vue|js)$/,
        //   loader: 'vue-loader',
        //   options: {
        //     hotReload: true // Active le rechargement à chaud pour les composants Vue
        //   }
        // });

        cfg.module.rules.push({
          exclude: /node_modules/,
          test: /\.js$/,
          loader: 'babel-loader',
          options: {
            presets: ['@babel/preset-env'],
            // hotReload: true // Active le rechargement à chaud pour les composants Vue
          }
        });

        // cfg.module.rules.push({
        //   resourceQuery: /blockType=i18n/,
        //   use: [
        //     { loader: '@kazupon/vue-i18n-loader' },
        //     { loader: 'yaml-loader' }
        //   ]
        // })

        cfg.resolve.extensions.push('.js', '.vue', '.json');

        cfg.resolve.alias = {
          ...cfg.resolve.alias, // This adds the existing alias
          // Add your own alias like this
          '@': path.resolve(__dirname, './src'),
          mixins: path.resolve(__dirname, './src/mixins'),
          components: path.resolve(__dirname, './src/components'),
        }

        // cfg.module.rules.forEach(rule => {
        //   // On vérifie si le test contient "styl" afin d'identifier les fichiers .styl
        //   if (rule.test && rule.test.toString().includes('styl')) {
        //     // Pour chaque loader utilisé dans cette règle
        //     if (Array.isArray(rule.use)) {
        //       rule.use.forEach(loader => {
        //         // On repère le stylus-loader
        //         if (
        //           loader.loader &&
        //           loader.loader.includes('stylus-loader')
        //         ) {
        //           // Assurez-vous que l'objet options existe
        //           loader.options = loader.options || {};
        //           // Pour stylus-loader v8 ou plus récent, utilisez `additionalData`
        //           // Les versions plus anciennes utilisaient parfois `data`
        //           loader.options.additionalData =
        //             '@import "~@/css/variables.styl";';
        //         }
        //       });
        //     }
        //   }
        // });


      }
    },

    // Full list of options: https://v2.quasar.dev/quasar-cli-webpack/quasar-config-file#devserver
    devServer: {
      https: false,
      host:'localhost',
      port: 8082,
      open: false,
      hot:true
    },

    // https://v2.quasar.dev/quasar-cli-webpack/quasar-config-file#framework
    framework: {
      // config: {},
      all: 'auto',
      directives: [
        'Ripple',
        'ClosePopup'
      ],
      // iconSet: 'material-icons', // Quasar icon set
      // lang: 'en-US', // Quasar language pack

      // For special cases outside of where the auto-import strategy can have an impact
      // (like functional components as one of the examples),
      // you can manually specify Quasar components/directives to be available everywhere:
      //
      // components: [],
      // directives: [],

      // Quasar plugins
      plugins: ['Cookies',
        'Loading',
        'Notify',
        'Meta',
        'LocalStorage',
        'SessionStorage'
      ]
    },

    // animations: 'all', // --- includes all animations
    // https://quasar.dev/options/animations
    animations: [
      'fadeInRight',
      'fadeInLeft',
      'zoomOutRight',
      'zoomOutLeft',
      'fadeIn',
      'fadeOutUp',
      'fadeInDown',
      'fadeOut',
      'fadeInUp',
      'zoomIn',
      'zoomOut'
    ],

    // https://v2.quasar.dev/quasar-cli-webpack/quasar-config-file#sourcefiles
    sourceFiles: {
      rootComponent: 'src/App.vue',
      router: 'src/router/index',
      store: 'src/store/index',
    //   indexHtmlTemplate: 'index.html',
    //   pwaRegisterServiceWorker: 'src-pwa/register-service-worker',
    //   pwaServiceWorker: 'src-pwa/custom-service-worker',
    //   pwaManifestFile: 'src-pwa/manifest.json',
    //   electronMain: 'src-electron/electron-main',
    //   electronPreload: 'src-electron/electron-preload'
    //   bexManifestFile: 'src-bex/manifest.json
    },

    // https://v2.quasar.dev/quasar-cli-webpack/developing-ssr/configuring-ssr
    ssr: {
      prodPort: 3000, // The default port that the production server should use
                      // (gets superseded if process.env.PORT is specified at runtime)

      middlewares: [
        'extension',
        'render' // keep this as last one
      ],
      include: ['booter'],

      // extendPackageJson (json) {},
      // extendSSRWebserverConf (esbuildConf) {},

      // manualStoreSerialization: true,
      // manualStoreSsrContextInjection: true,
      // manualStoreHydration: true,
      // manualPostHydrationTrigger: true,

      pwa: false
      // pwaOfflineHtmlFilename: 'offline.html', // do NOT use index.html as name!

      // pwaExtendGenerateSWOptions (cfg) {},
      // pwaExtendInjectManifestOptions (cfg) {}
    },

    // https://v2.quasar.dev/quasar-cli-webpack/developing-pwa/configuring-pwa
    pwa: {
      // workboxMode: 'GenerateSW' // 'GenerateSW' or 'InjectManifest'
      // swFilename: 'sw.js',
      // manifestFilename: 'manifest.json',
      // extendManifestJson (json) {},
      // useCredentialsForManifestTag: true,
      // injectPwaMetaTags: false,
      // extendPWACustomSWConf (esbuildConf) {},
      // extendGenerateSWOptions (cfg) {},
      // extendInjectManifestOptions (cfg) {}
      manifest: {
        name: 'JetAndCo',
        short_name: 'JetAndCo',
        description: 'The Disruptive Marketplace of Business Aviation',
        display: 'minimal-ui',
        categories: ['travel'],
        orientation: 'portrait',
        background_color: '#ffffff',
        prefer_related_applications: true,
        related_applications: [
          {
            'platform': 'play',
            'id': 'org.quasar.cordova.app'
          }
        ],
        icons: [{
          'src': 'statics/icons/icon-128x128.png',
          'sizes': '128x128',
          'type': 'image/png'
        },
        {
          'src': 'statics/icons/icon-192x192.png',
          'sizes': '192x192',
          'type': 'image/png'
        },
        {
          'src': 'statics/icons/icon-256x256.png',
          'sizes': '256x256',
          'type': 'image/png'
        },
        {
          'src': 'statics/icons/icon-384x384.png',
          'sizes': '384x384',
          'type': 'image/png'
        },
        {
          'src': 'statics/icons/icon-512x512.png',
          'sizes': '512x512',
          'type': 'image/png'
        }
        ]
      }
    },

    // Full list of options: https://v2.quasar.dev/quasar-cli-webpack/developing-cordova-apps/configuring-cordova
    cordova: {
      // noIosLegacyBuildFlag: true, // uncomment only if you know what you are doing
    },

    // Full list of options: https://v2.quasar.dev/quasar-cli-webpack/developing-capacitor-apps/configuring-capacitor
    capacitor: {
      hideSplashscreen: true
    },

    // Full list of options: https://v2.quasar.dev/quasar-cli-webpack/developing-electron-apps/configuring-electron
    electron: {
      // extendElectronMainConf (esbuildConf) {},
      // extendElectronPreloadConf (esbuildConf) {},

      // extendPackageJson (json) {},

      // Electron preload scripts (if any) from /src-electron, WITHOUT file extension
      preloadScripts: [ 'electron-preload' ],

      // specify the debugging port to use for the Electron app when running in development mode
      inspectPort: 5858,

      bundler: 'packager', // 'packager' or 'builder'

      packager: {
        // https://github.com/electron-userland/electron-packager/blob/master/docs/api.md#options

        // OS X / Mac App Store
        // appBundleId: '',
        // appCategoryType: '',
        // osxSign: '',
        // protocol: 'myapp://path',

        // Windows only
        // win32metadata: { ... }
      },

      builder: {
        // https://www.electron.build/configuration/configuration

        appId: 'jetandco'
      }
    },

    // Full list of options: https://v2.quasar.dev/quasar-cli-webpack/developing-browser-extensions/configuring-bex
    bex: {
      // extendBexScriptsConf (esbuildConf) {},
      // extendBexManifestJson (json) {},

      /**
       * The list of extra scripts (js/ts) not in your bex manifest that you want to
       * compile and use in your browser extension. Maybe dynamic use them?
       *
       * Each entry in the list should be a relative filename to /src-bex/
       *
       * @example [ 'my-script.ts', 'sub-folder/my-other-script.js' ]
       */
      extraScripts: []
    }
  }
})
