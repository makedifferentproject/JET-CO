FROM debian:buster

ARG UID
ARG GID

RUN echo "uid: $UID, gid: $GID"


RUN userdel -f www-data && \
  if getent group www-data ; then groupdel www-data; fi && \
  groupadd -g ${GID} www-data && \
  useradd -l -u ${UID} -g www-data www-data && \
  mkdir -p /home/www-data/src

RUN apt-get update && apt-get install -y gnupg2 curl && \
  curl -sS https://dl.yarnpkg.com/debian/pubkey.gpg | apt-key add - && \
  echo "deb https://dl.yarnpkg.com/debian/ stable main" | tee /etc/apt/sources.list.d/yarn.list && \
  curl -sL https://deb.nodesource.com/setup_12.x | bash - && \
  apt-get update && \
  apt-get install -y wget git zip unzip nodejs yarn vim tini

RUN npm install -g @quasar/cli

RUN mkdir -p /home/www-data/src && chown -R www-data:www-data /home/www-data

USER www-data

WORKDIR /home/www-data/src

COPY . .

ENTRYPOINT ["/usr/bin/tini", "--"]

# Run your program under Tini
CMD ["/bin/bash"]
