'use strict'

// Pruebas de caracterización: fijan el comportamiento observable de index.js
// antes y después de la refactorización. Se ejecutan con node:test.

const test = require('node:test')
const assert = require('node:assert/strict')
const path = require('node:path')
const accepts = require(path.resolve(process.env.TARGET_DIR || path.join(__dirname, '..'), 'index.js'))

function req (headers) {
  return { headers: headers || {} }
}

test('se puede llamar con y sin new', () => {
  const a = accepts(req())
  const b = new accepts(req()) // eslint-disable-line new-cap
  assert.ok(a instanceof accepts)
  assert.ok(b instanceof accepts)
})

test('los alias apuntan a la misma función', () => {
  const p = accepts.prototype
  assert.equal(p.type, p.types)
  assert.equal(p.encoding, p.encodings)
  assert.equal(p.charset, p.charsets)
  assert.equal(p.lang, p.langs)
  assert.equal(p.lang, p.language)
  assert.equal(p.lang, p.languages)
})

test('types: sin encabezado Accept devuelve el primer tipo', () => {
  const a = accepts(req())
  assert.equal(a.types('json', 'html'), 'json')
  assert.equal(a.types(['html', 'json']), 'html')
})

test('types: sin argumentos devuelve los tipos aceptados', () => {
  const a = accepts(req({ accept: 'text/html, application/json;q=0.5' }))
  assert.deepEqual(a.types(), ['text/html', 'application/json'])
  assert.deepEqual(a.type(), ['text/html', 'application/json'])
})

test('types: acepta lista como argumentos o como arreglo', () => {
  const a = accepts(req({ accept: 'text/*;q=0.5, application/json' }))
  assert.equal(a.types('html', 'json'), 'json')
  assert.equal(a.types(['html', 'json']), 'json')
})

test('types: acepta extensiones y tipos MIME completos', () => {
  const a = accepts(req({ accept: 'text/*, application/json' }))
  assert.equal(a.types('html'), 'html')
  assert.equal(a.types('text/html'), 'text/html')
  assert.equal(a.types('application/json'), 'application/json')
})

test('types: devuelve false si nada coincide', () => {
  const a = accepts(req({ accept: 'text/*, application/json' }))
  assert.equal(a.types('image/png'), false)
  assert.equal(a.types('png'), false)
})

test('types: ignora extensiones desconocidas', () => {
  const a = accepts(req({ accept: '*/*' }))
  assert.equal(a.types('zzzunknown', 'json'), 'json')
})

test('types: arreglo vacío devuelve todos los tipos aceptados', () => {
  const a = accepts(req({ accept: 'text/plain' }))
  assert.deepEqual(a.types([]), ['text/plain'])
})

test('encodings: lista aceptada, mejor opción y false', () => {
  const a = accepts(req({ 'accept-encoding': 'gzip, deflate;q=0.5' }))
  assert.deepEqual(a.encodings(), ['gzip', 'deflate', 'identity'])
  assert.equal(a.encoding('deflate', 'gzip'), 'gzip')
  assert.equal(a.encoding(['deflate', 'gzip']), 'gzip')
  assert.equal(a.encodings('br'), false)
})

test('encodings: sin encabezado', () => {
  const a = accepts(req())
  assert.deepEqual(a.encodings(), ['identity'])
  assert.equal(a.encodings('gzip', 'identity'), 'identity')
})

test('charsets: lista aceptada, mejor opción y false', () => {
  const a = accepts(req({ 'accept-charset': 'utf-8, iso-8859-1;q=0.2, utf-7;q=0.5' }))
  assert.deepEqual(a.charsets(), ['utf-8', 'utf-7', 'iso-8859-1'])
  assert.equal(a.charset('iso-8859-1', 'utf-7'), 'utf-7')
  assert.equal(a.charset(['iso-8859-1', 'utf-7']), 'utf-7')
  assert.equal(a.charsets('ascii'), false)
})

test('charsets: sin encabezado devuelve todos', () => {
  const a = accepts(req())
  assert.deepEqual(a.charsets(), ['*'])
  assert.equal(a.charsets('utf-8', 'ascii'), 'utf-8')
})

test('languages: lista aceptada, mejor opción y false', () => {
  const a = accepts(req({ 'accept-language': 'en;q=0.8, es, pt' }))
  assert.deepEqual(a.languages(), ['es', 'pt', 'en'])
  assert.equal(a.language('en', 'es'), 'es')
  assert.equal(a.lang(['en', 'pt']), 'pt')
  assert.equal(a.langs('fr'), false)
})

test('languages: sin encabezado devuelve todos', () => {
  const a = accepts(req())
  assert.deepEqual(a.languages(), ['*'])
  assert.equal(a.languages('es', 'en'), 'es')
})

test('las instancias conservan los encabezados de la petición', () => {
  const headers = { accept: 'text/html' }
  const a = accepts(req(headers))
  assert.equal(a.headers, headers)
})
