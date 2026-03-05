# Jet & Co

## Installer le projet

**Environnement recommandé**:

- node 12.x
- yarn
- quasar CLI

```
git clone git@gitlab.sentinellesduweb.com:Jeremy/jetandco_app.git
cd jetandco_app
cp .env.example .env
yarn install
quasar dev -m ssr
```

L'application dépend du l'API Jet and Co, disponible sur ce repo [ Gitlab ](https://gitlab.sentinellesduweb.com/Jeremy/jetandco_app)

## Installer le projet avec Docker

```
git clone git@gitlab.sentinellesduweb.com:Jeremy/jetandco_app.git
cd jetandco_app
cp .env.example .env
docker-compose build --build-arg UID=$(id -u) --build-arg GID=$(id -g)
docker-compose up -d
docker-compose exec app bash
yarn install
quasar dev
```

## Déploiement

Sur le serveur de [dev](https://jetandco.sentinellesduweb.net/):

```
dep deploy -vvv
```

Sur le serveur de [prod](https://www.jetandco.com/):

```
dep deploy -vvv prod
```

## Compilez un APK pour Android

Un certain nombre de programmes doivent être installés au préalable:

- Java JDK: installed 1.8.0
- Android SDK
- Android target: installed android-29,android-28,android-27,android-26,android-25,android-24,android-23,android-22,android-21
- Gradle: installed /opt/gradle/gradle-5.0/bin/gradle
- Cordova 9.x

Editez le fihier `.env.prod` en vous inspirant du `.env.prod.example` et compléter surtout la variable ZIPALIGN_PATH.

Puis lancer la commande de compilation `gulp apk`

Vous pouvez récupérer votre APK dans le dossier `apk`.

La prochaine fois que vous voudrez compiler un APK, lancer juste la commande `gulp apk`.

## Compiler pour IOS

Le pré-requis est d'avoir installé Xcode sur sa machine.

La 1ère étape est de compiler le projet avec cette commande:
`quasar build -m capacitor -T ios --ide`

Le reste se déroule dans Xcode en suivant les étapes de ce [tutoriel](https://quasar.dev/quasar-cli/developing-capacitor-apps/publishing-to-store#iOS-Publishing)

## Liens utiles

- [Vuejs](https://vuejs.org/v2/guide/)
- [Quasar](https://v1.quasar-framework.org/start/pick-quasar-flavour)
- [Vuex](https://vuex.vuejs.org/fr/guide/)
- [Vue router](https://router.vuejs.org/)
- [Vuelidate](https://vuelidate.netlify.com/#getting-started)
