// module.exports = function (loc, priority = 0.5, changefreq = 'monthly') {
export default (loc, priority = 0.5, changefreq = 'monthly') => {
    return `<url>
        <loc>${loc}</loc>
        <changefreq>${changefreq}</changefreq>
        <priority>${priority}</priority>
        </url>`
}
