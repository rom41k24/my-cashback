FROM node:24-bookworm-slim

WORKDIR /app

COPY --chown=node:node package.json server.js index.html style.css app.js manifest.json icon.svg apple-touch-icon.png icon-192.png icon-512.png sw.js ./

ENV NODE_ENV=production
ENV HOST=0.0.0.0
ENV PORT=8760
ENV DATA_DIR=/data

USER 1000:1000

EXPOSE 8760

CMD ["node", "server.js"]
