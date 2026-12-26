# Changelog

## 3.0.0

Matching now follows RabbitMQ's rules for topic patterns, so some keys give a
different result than in 2.0.0.

### Breaking changes

- `parse` requires the whole key to match, like `test` already did. Before,
  `chat.*` also matched a part of `other.chat.x.y`. It now throws an error.
- `#` matches zero words together with its dot, so `a.#` matches `a`. `parse`
  returns `''` for that part.
- `*` and `#` match any characters, such as `@` and `:`. `*` still stops at a dot.
- `*` and `#` are only wildcards when they are a whole word. In `a#`, the `#` is
  a literal character.
- Other special characters in a pattern, such as `+`, are matched literally.
- A pattern can contain at most one `#`. More than one does not throw, but can
  match incorrectly.
- The `rules`, `replaceParse` and `replaceTest` properties are removed.
- Only the package itself can be loaded, not files inside it such as
  `rabbit-routingkey-parser/index.js`.

### Added

- TypeScript types.

### Changed

- `parse` throws an `Error` that names the key and the pattern when they do not
  match, instead of a `TypeError`.
