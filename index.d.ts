declare class RoutingKeyParser {
  /**
   * Returns the key followed by the part matched by each wildcard.
   * Throws if the key does not match the pattern.
   */
  parse (pattern: string, key: string): string[]

  /** Returns whether the whole key matches the pattern. */
  test (pattern: string, key: string): boolean
}

export = RoutingKeyParser
