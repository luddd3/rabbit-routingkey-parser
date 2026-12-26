'use strict'

class RoutingKeyParser {
  #cache = new Map()

  parse (pattern, key) {
    const match = this.#getRegExp(pattern).exec(key)
    if (!match) throw new Error(`'${key}' does not match '${pattern}'`)

    const parts = match.slice()
    for (let i = 1; i < parts.length; i++) parts[i] ??= ''
    return parts
  }

  test (pattern, key) {
    return this.#getRegExp(pattern).test(key)
  }

  // '*' matches exactly one word and '#' zero or more. The dot next to a '#' is
  // optional together with it, since 'a.#' also matches 'a'.
  #getRegExp (pattern) {
    let re = this.#cache.get(pattern)
    if (!re) {
      const source = pattern
        .split('.')
        .map(word => word === '*' ? '([^.]*)' : word.replace(/[\\^$*+?()[\]{}|]/g, '\\$&'))
        .join('\\.')
        .replace(/^#$/, '(.*)')
        .replace(/^#\\\./, '(?:(.*)\\.)?')
        .replace(/\\\.#(?=\\\.|$)/, '(?:\\.(.*))?')
      re = new RegExp(`^${source}$`)
      this.#cache.set(pattern, re)
    }
    return re
  }
}

module.exports = RoutingKeyParser
