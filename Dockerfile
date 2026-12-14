# syntax=docker/dockerfile:1

# The site's production image:
#
#   docker build -t ghcr.io/jleveneur/jleveneur-portfolio .
#
# The Deploy workflow builds it (jleveneur/config's images.yml) and publishes
# it to GHCR, and `deploy/compose.yml` runs it on the VPS. `.dockerignore`
# keeps the host's dependencies, build output and `.env` files out of the build
# context.

ARG BUN_VERSION=1.4.4

# Bun installs the packages, builds, and serves, as in CI. No Node anywhere.
FROM oven/bun:${BUN_VERSION} AS build
ENV NEXT_TELEMETRY_DISABLED=1 \
    DO_NOT_TRACK=1
WORKDIR /repo

# Installing from the manifests alone keeps the dependency layer cached until
# package.json or bun.lock changes. The `prepare` script skips installing Git
# hooks without `.git`.
COPY package.json bun.lock bunfig.toml ./
COPY scripts ./scripts
RUN --mount=type=cache,target=/root/.bun/install/cache \
    bun install --frozen-lockfile
COPY . .
# The environment has no required variable, so the build needs no placeholder:
# the container gets the real values when it starts.
RUN bun run build \
    && mkdir -p public
# The final image is Alpine. Bun installs sharp's binaries for both C
# libraries and Next traces both into the standalone server: keep the musl
# one, drop the glibc one (and the links to it).
RUN if [ -d .next/standalone/node_modules/.bun ]; then \
      find .next/standalone/node_modules/.bun -maxdepth 1 \
        \( -name '@img+sharp-linux-*' -o -name '@img+sharp-libvips-linux-*' \) \
        -exec rm -rf {} + ; \
    fi \
    && find .next/standalone -xtype l -delete

# The final image: Bun, and the standalone server Next traced, its hashed
# assets, and `public/`. No dependencies installed, no sources.
FROM oven/bun:${BUN_VERSION}-alpine AS app
ENV NODE_ENV=production \
    NEXT_TELEMETRY_DISABLED=1 \
    PORT=3000 \
    HOSTNAME=0.0.0.0
WORKDIR /app
COPY --from=build --chown=bun:bun /repo/.next/standalone ./
COPY --from=build --chown=bun:bun /repo/.next/static ./.next/static
COPY --from=build --chown=bun:bun /repo/public ./public
USER bun
EXPOSE 3000
CMD ["bun", "server.js"]
