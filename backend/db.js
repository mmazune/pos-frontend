// Tiny JSON file database.
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const DB_PATH = path.join(__dirname, 'db.json')

const DEFAULT_DATA = {
    users: [],
    orders: [],
    tables: [],
    menu: [],
}

function ensureFile() {
    if (!fs.existsSync(DB_PATH)) {
        fs.writeFileSync(DB_PATH, JSON.stringify(DEFAULT_DATA, null, 2))
    }
}

export function readDB() {
    ensureFile()
    const raw = fs.readFileSync(DB_PATH, 'utf-8')
    try {
        const data = JSON.parse(raw)
        return { ...DEFAULT_DATA, ...data }
    } catch {
        return { ...DEFAULT_DATA }
    }
}

export function writeDB(data) {
    fs.writeFileSync(DB_PATH, JSON.stringify(data, null, 2))
}

export function uid(prefix = '') {
    return prefix + Math.random().toString(36).slice(2, 10) + Date.now().toString(36)
}
