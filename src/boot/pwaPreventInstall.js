export default async () => {
  window.addEventListener('beforeinstallprompt', (e) => {
    // console.log('prevent install')
    e.preventDefault()
  })
}
