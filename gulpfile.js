const {
  series,
  parallel
} = require('gulp')
const exec = require('child_process').exec
const env = require('gulp-env')

const pathApk = 'src-cordova/platforms/android/app/build/outputs/apk/release/app-release-unsigned.apk'
// const pathApk = 'dist/capacitor/android/apk/release/app-release-unsigned.apk'

env({
  file: '.env.prod',
  vars: {
    // any variables you want to overwrite
  },
  type: 'ini'
})

function myExec (cmd, cb) {
  exec(cmd, function (err, stdout, stderr) {
    console.log(stdout)
    console.log(stderr)
    cb(err)
  })
}

function apkBuild (cb) {
  // myExec('quasar build -m capacitor -T android', cb)
  myExec('quasar build -m cordova -T android', cb)
}

function apkSign (cb) {
  let cmd = 'jarsigner -verbose -sigalg SHA1withRSA -digestalg SHA1 -keystore jac ' + pathApk + ' -storepass ' + process.env.JARSIGNER_PWD + ' key0'
  myExec(cmd, cb)
}

function apkOptimize (cb) {
  let event = new Date()
  let d = event.getDate() + '-' + (event.getMonth() + 1) + '-' + event.getFullYear() + '-' + event.getHours() + '-' + event.getMinutes() + '-' + event.getSeconds()
  let cmd = process.env.ZIPALIGN_PATH + ' -v 4 ' + pathApk + ' apk/' + d + '.apk'
  myExec(cmd, cb)
}

function ipa (cb) {
  cb()
}

exports.apk = series(apkBuild, apkSign, apkOptimize)
exports.ipa = ipa
exports.default = parallel(apkBuild, apkSign, apkOptimize, ipa)
