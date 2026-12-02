FROM mcr.microsoft.com/devcontainers/javascript-node:1-22-bookworm

# Chromium system libraries for `npm run check`. Version matches package.json.
RUN npx -y playwright@1.65.0 install-deps chromium \
 && rm -rf /var/lib/apt/lists/*

# node_modules lives in its own volume (see devcontainer.json) so the Linux
# install never overwrites the one on the host. Creating the folder here, owned
# by the container user, means a new volume starts with that owner.
RUN mkdir -p /workspaces/ai-design/node_modules \
 && chown -R node:node /workspaces

# Take away root: nothing running in the container can use sudo.
# (The package itself refuses to be removed, so drop the grant and the setuid bit.)
RUN rm -f /etc/sudoers.d/* \
 && chmod u-s /usr/bin/sudo
