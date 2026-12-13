'use strict'

// Pruebas de db.js con mysql2 y dotenv simulados (no se necesita un servidor MySQL).

const test = require('node:test')
const assert = require('node:assert/strict')
const path = require('node:path')
const Module = require('node:module')

const TARGET = path.resolve(process.env.TARGET_DIR || path.join(__dirname, '..'), 'db.js')

function load (env, connectError) {
  const calls = { config: null, logs: [] }
  const fakeConnection = {
    connect (cb) { cb(connectError || null) }
  }
  const originalLoad = Module._load
  const originalLog = console.log
  const originalError = console.error
  Module._load = function (request, parent, isMain) {
    if (request === 'mysql2') {
      return { createConnection (cfg) { calls.config = cfg; return fakeConnection } }
    }
    if (request === 'dotenv') return { config () {} }
    return originalLoad.apply(this, arguments)
  }
  console.log = (...a) => calls.logs.push(['log', a.join(' ')])
  console.error = (...a) => calls.logs.push(['error', a.join(' ')])
  const saved = {}
  for (const k of ['DB_HOST', 'DB_USER', 'DB_PASSWORD', 'DB_NAME']) {
    saved[k] = process.env[k]
    if (env && env[k] !== undefined) process.env[k] = env[k]
    else delete process.env[k]
  }
  delete require.cache[TARGET]
  try {
    const mod = require(TARGET)
    return { mod, calls, fakeConnection }
  } finally {
    Module._load = originalLoad
    console.log = originalLog
    console.error = originalError
    for (const k of Object.keys(saved)) {
      if (saved[k] === undefined) delete process.env[k]
      else process.env[k] = saved[k]
    }
  }
}

const ENV = { DB_HOST: 'localhost', DB_USER: 'root', DB_PASSWORD: 'secreto', DB_NAME: 'biblioteca' }

test('exporta la conexión y la crea con las variables de entorno', () => {
  const { mod, calls, fakeConnection } = load(ENV)
  assert.equal(mod, fakeConnection)
  assert.deepEqual(calls.config, {
    host: 'localhost', user: 'root', password: 'secreto', database: 'biblioteca'
  })
})

test('con conexión exitosa muestra el mensaje de éxito', () => {
  const { calls } = load(ENV)
  assert.ok(calls.logs.some(([, m]) => m.includes('Conexion exitosa')))
})

test('con error de conexión NO debe anunciar éxito', () => {
  const { calls } = load(ENV, new Error('ECONNREFUSED'))
  assert.ok(calls.logs.some(([, m]) => m.includes('Error al conectar')))
  assert.ok(!calls.logs.some(([, m]) => m.includes('Conexion exitosa')))
})
