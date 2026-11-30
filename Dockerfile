FROM oven/bun:1-alpine AS builder
WORKDIR /app
COPY . /app/
RUN bun install
RUN bun run build

FROM scratch
COPY --from=builder /app/dist /
