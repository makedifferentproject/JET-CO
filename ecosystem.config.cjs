module.exports = {
    apps: [{
        "name": "app",
        "script": "./index.mjs",
        "cwd": "./current/dist/ssr",
        "exec_mode": "cluster",
        "instances": "max",
        "env": {
            "API_URL": "https://admin.jetandco.com",
            "IMG_URL": "https://admin.jetandco.com/uploads/images/",
            "PDF_URL": "https://admin.jetandco.com/uploads/pdf/",
            "MY_APP": "https://www.jetandco.com",
            "GOOGLE_API_KEY": "AIzaSyDJL1lcCjNKRZcEvRe4TZ-r1UL0yyLaHzc"
        }
    }]
}
