FROM node:18-alpine

WORKDIR /app

COPY package.json package-lock.json ./

# Fail the image build if the package metadata that controls Node's module mode
# is missing or does not enable ES modules.
RUN node -e "const p = require('./package.json'); if (p.type !== 'module') { throw new Error('Expected /app/package.json to set type=module'); }"

RUN npm install --production

COPY . .

RUN mkdir -p logs

EXPOSE 5000

CMD [ "node", "src/server.js" ]
