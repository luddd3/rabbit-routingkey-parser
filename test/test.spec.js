'use strict'

const { describe, it } = require('node:test')
const Parser = require('rabbit-routingkey-parser')

const parser = new Parser()

describe('Parser tests', () => {
  it('single star match', t => {
    const result = parser.test('hello.*', 'hello.world')
    t.assert.ok(result)
  })

  it('single star not match', t => {
    const result = parser.test('hello.*', 'hell.world')
    t.assert.ok(!result)
  })

  it('single star in middle', t => {
    const result = parser.test('brave.*.world', 'brave.new.world')
    t.assert.ok(result)
  })

  it('single star in middle not match', t => {
    const result = parser.test('brave.*.world', 'brave.new.worldd')
    t.assert.ok(!result)
  })

  it('many stars in end match', t => {
    const result = parser.test('brave.*.*', 'brave.new.world')
    t.assert.ok(result)
  })

  it('many stars in end not match', t => {
    const result = parser.test('brave.*.*', 'brave.new')
    t.assert.ok(!result)
  })

  it('hash matches zero words', t => {
    t.assert.ok(parser.test('brave.#', 'brave'))
    t.assert.ok(parser.test('#.world', 'world'))
    t.assert.ok(parser.test('brave.#.world', 'brave.world'))
  })

  it('hash only matches whole words', t => {
    t.assert.ok(!parser.test('brave.#', 'braver'))
    t.assert.ok(!parser.test('#.world', 'myworld'))
  })

  it('star matches any characters except a dot', t => {
    t.assert.ok(parser.test('hello.*', 'hello.å@b:c'))
    t.assert.ok(!parser.test('hello.*', 'hello.new.world'))
  })

  it('treats other special characters literally', t => {
    t.assert.ok(parser.test('a+.*', 'a+.b'))
    t.assert.ok(!parser.test('a+.*', 'aa.b'))
  })
})
