# --- Build stage ---
FROM hexpm/elixir:1.17.3-erlang-27.1.2-debian-bookworm-20241016-slim AS builder

ENV MIX_ENV=prod

RUN apt-get update -y && \
    apt-get install -y build-essential git libsqlite3-dev && \
    apt-get clean && rm -rf /var/lib/apt/lists/*

WORKDIR /app

RUN mix local.hex --force && mix local.rebar --force

COPY mix.exs mix.lock ./
RUN mix deps.get --only prod
RUN mkdir config
COPY config/config.exs config/prod.exs config/runtime.exs config/
RUN mix deps.compile

COPY lib lib
COPY priv priv

RUN mix compile
RUN mix release

# --- Runtime stage ---
FROM debian:bookworm-slim AS runner

RUN apt-get update -y && \
    apt-get install -y libstdc++6 openssl libncurses6 libsqlite3-0 ca-certificates curl && \
    apt-get clean && rm -rf /var/lib/apt/lists/*

ENV MIX_ENV=prod
ENV PHX_SERVER=true

WORKDIR /app

COPY --from=builder /app/_build/prod/rel/wse_api ./

RUN mkdir -p /data

EXPOSE 4000

CMD ["/app/bin/wse_api", "start"]
