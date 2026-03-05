/*
 * This file runs in a Node context (it's NOT transpiled by Babel), so use only
 * the ES6 features that are supported by your Node version. https://node.green/
 *
 * WARNING!
 * If you import anything from node_modules, then make sure that the package is specified
 * in package.json > dependencies and NOT in devDependencies
 *
 * Note: This file is used for both PRODUCTION & DEVELOPMENT.
 * Note: Changes to this file (but not any file it imports!) are picked up by the
 * development server, but such updates are costly since the dev-server needs a reboot.
 */


// module.exports.extendApp = function ({ app, ssr }) {
export default async ({ app, ssrContext }) => {
  /*
     Extend the parts of the express app that you
     want to use with development server too.

     Example: app.use(), app.get() etc
  */

    const axios = require('axios')
    const buildXmlUrl = require('./build-xml-url')

    const dotenv = require('dotenv')

    dotenv.config({ path: process.env.NODE_ENV === 'production' ? '../../.env.prod' : '.env' })

    const apiUrl = process.env.API_URL
    const baseUrl = process.env.MY_APP


  app.get('/robots.txt', (req, res) => {
    res.type('text/plain')
    res.send(`Sitemap: ${apiUrl}/sitemap.xml`)
    // res.send(`User-agent: *\nDisallow: /`)
  })

  app.get('/sitemap.xml', (req, res) => {
    res.redirect(301, `${apiUrl}/sitemap.xml`);
  });

  // app.get('/sitemap.xml', (req, res) => {
  //   res.set({ 'Content-Type': 'application/xml' })
  //   res.send(`<?xml version="1.0" encoding="UTF-8"?>
  //         <sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  //           <sitemap>
  //             <loc>${baseUrl}/general.xml</loc>
  //           </sitemap>
  //           <sitemap>
  //             <loc>${baseUrl}/aircrafts.xml</loc>
  //           </sitemap>
  //           <sitemap>
  //             <loc>${baseUrl}/companies.xml</loc>
  //           </sitemap>
  //           <sitemap>
  //             <loc>${baseUrl}/empty-legs.xml</loc>
  //           </sitemap>
  //          </sitemapindex>
  //       `)
  // })

  // app.get('/general.xml', (req, res) => {
  //   res.set({ 'Content-Type': 'application/xml' })
  //   res.send(`<?xml version="1.0" encoding="UTF-8"?>
  //       <urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  //         <url>
  //             <loc>${baseUrl}</loc>
  //             <changefreq>monthly</changefreq>
  //             <priority>1</priority>
  //         </url>
  //         <url>
  //             <loc>${baseUrl}/map/companies</loc>
  //             <changefreq>weekly</changefreq>
  //             <priority>0.9</priority>
  //         </url>
  //         <url>
  //             <loc>${baseUrl}/map/aircrafts</loc>
  //             <changefreq>weekly</changefreq>
  //             <priority>0.9</priority>
  //         </url>
  //         <url>
  //             <loc>${baseUrl}/glossary</loc>
  //         </url>
  //         <url>
  //             <loc>${baseUrl}/pages/legal-notice</loc>
  //             <priority>0.2</priority>
  //         </url>
  //       </urlset>
  //         `)
  // })

  // app.get('/companies.xml', async (req, res) => {
  //   const routes = await axios.get(apiUrl + '/api/companies?pagination=false&order[name]=asc')
  //     .then(r => {
  //       let routes = ''
  //       r.data['hydra:member'].forEach(e => {
  //         routes += buildXmlUrl(baseUrl + '/companies/' + e.slug + '/' + e.id)
  //       })
  //       return routes
  //     })
  //     .catch(() => {
  //       res.status(500).send('500 | Internal Server Error')
  //     })

  //   res.set({ 'Content-Type': 'application/xml' })
  //   res.send(`<?xml version="1.0" encoding="UTF-8"?>
  //       <urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  //         <url>
  //             <loc>${baseUrl}/companies</loc>
  //             <changefreq>weekly</changefreq>
  //         </url>
  //         ${routes}
  //       </urlset >
  //     `)
  // })

  // app.get('/aircrafts.xml', async (req, res) => {
  //   const routes = await axios.get(apiUrl + '/api/aircrafts?ownedBy.isAircraftPageVisible=true&groups[]=sitemap&pagination=false&order[registrationNumber]=asc')
  //     .then(r => {
  //       let routes = ''
  //       r.data['hydra:member'].forEach(e => {
  //         routes += buildXmlUrl(baseUrl + '/aircrafts/' + e.slug)
  //       })
  //       return routes
  //     })
  //     .catch(() => {
  //       res.status(500).send('500 | Internal Server Error')
  //     })

  //   res.set({ 'Content-Type': 'application/xml' })
  //   res.send(`<?xml version="1.0" encoding="UTF-8" ?>
  //   <urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  //   ${routes}
  //   </urlset>
  //         `)
  // })

  // app.get('/empty-legs.xml', (req, res) => {
  //   res.set({ 'Content-Type': 'application/xml' })
  //   res.send(`<?xml version="1.0" encoding="UTF-8" ?>
  //   <urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  //     <url>
  //       <loc>${baseUrl}/empty-legs</loc>
  //       <changefreq>daily</changefreq>
  //       <priority>1</priority>
  //     </url>
  //   </urlset>
  //         `)
  // })

  app.get('/embed/:type/:id/*', (req, res) => {
    res.setHeader('Content-Type', 'text/html')

    axios.get(apiUrl + `/api/iframe_authorizations/${req.params.id}`)
      .then(r => {
        if (r.data.types.indexOf(req.params.type) === -1) {
          res.status(403).send('403 | Access denied')
        } else {
          res.setHeader('X-frame-options', `ALLOW-FROM ${r.data.domains.join(' ')}`)
          res.setHeader('Content-Security-Policy', `frame-ancestors ${r.data.domains.join(' ')}`)

          ssr.renderToString({ req, res }, (err, html) => {
            if (err) {
              if (err.url) {
                res.redirect(err.url)
              } else if (err.code === 404) {
                res.status(404).send('404 | Page Not Found')
              } else {
                // Render Error Page or Redirect
                res.status(500).send('500 | Internal Server Error')
                if (ssr.settings.debug) {
                  console.error(`500 on ${req.url}`)
                  console.error(err)
                  console.error(err.stack)
                }
              }
            } else {
              res.send(html)
            }
          })
        }
      })
      .catch(() => {
        res.status(403).send('403 | Access denied')
      })
  })
}
