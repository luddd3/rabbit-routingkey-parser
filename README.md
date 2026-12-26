# rabbit-routingkey-parser

Matches routing keys against RabbitMQ topic patterns and extracts the parts
matched by `*` and `#`.

```sh
npm install rabbit-routingkey-parser
```

Requires Node.js 22.17 or later. Works with both `import` and `require`.

```js
import RoutingKeyParser from 'rabbit-routingkey-parser'

const parser = new RoutingKeyParser()

parser.test('brave.*.world', 'brave.new.world') // true

// The key, followed by one item per wildcard
parser.parse('brave.*.world', 'brave.new.world') // ['brave.new.world', 'new']
```

`*` matches exactly one word and `#` matches zero or more, as in RabbitMQ.
A pattern can contain at most one `#`.
`parse` throws if the key does not match.
