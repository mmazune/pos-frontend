import express from 'express'
import cors from 'cors'
import bcrypt from 'bcryptjs'
import jwt from 'jsonwebtoken'
import { readDB, writeDB, uid } from './db.js'

const app = express()
const PORT = process.env.PORT || 5000
const JWT_SECRET = process.env.JWT_SECRET || 'nimbus-dev-secret-change-me'

app.use(cors())
app.use(express.json())

// ---------- helpers ----------
const sanitizeUser = (u) => {
    if (!u) return null
    const { password, ...rest } = u
    return rest
}

const auth = (req, res, next) => {
    const header = req.headers.authorization || ''
    const token = header.startsWith('Bearer ') ? header.slice(7) : null
    if (!token) return res.status(401).json({ message: 'No token provided' })
    try {
        req.user = jwt.verify(token, JWT_SECRET)
        next()
    } catch {
        return res.status(401).json({ message: 'Invalid or expired token' })
    }
}

// ---------- health ----------
app.get('/api/health', (_req, res) => res.json({ ok: true }))

// ---------- auth ----------
app.post('/api/auth/register', async (req, res) => {
    const { name, email, phone, password, role } = req.body || {}
    if (!name || !email || !password) {
        return res.status(400).json({ message: 'Name, email and password are required' })
    }
    const db = readDB()
    if (db.users.find((u) => u.email.toLowerCase() === String(email).toLowerCase())) {
        return res.status(409).json({ message: 'Email is already registered' })
    }
    const hashed = await bcrypt.hash(password, 10)
    const user = {
        id: uid('u_'),
        name: String(name).trim(),
        email: String(email).trim(),
        phone: phone ? String(phone).trim() : '',
        role: role || 'Admin',
        password: hashed,
        createdAt: new Date().toISOString(),
    }
    db.users.push(user)
    writeDB(db)
    const token = jwt.sign({ id: user.id, email: user.email }, JWT_SECRET, { expiresIn: '7d' })
    res.status(201).json({ user: sanitizeUser(user), token })
})

app.post('/api/auth/login', async (req, res) => {
    const { email, password } = req.body || {}
    if (!email || !password) {
        return res.status(400).json({ message: 'Email and password are required' })
    }
    const db = readDB()
    const user = db.users.find((u) => u.email.toLowerCase() === String(email).toLowerCase())
    if (!user) return res.status(401).json({ message: 'Invalid credentials' })
    const ok = await bcrypt.compare(password, user.password)
    if (!ok) return res.status(401).json({ message: 'Invalid credentials' })
    const token = jwt.sign({ id: user.id, email: user.email }, JWT_SECRET, { expiresIn: '7d' })
    res.json({ user: sanitizeUser(user), token })
})

app.get('/api/auth/me', auth, (req, res) => {
    const db = readDB()
    const user = db.users.find((u) => u.id === req.user.id)
    if (!user) return res.status(404).json({ message: 'User not found' })
    res.json({ user: sanitizeUser(user) })
})

// ---------- generic CRUD factory ----------
const crud = (collection) => {
    const router = express.Router()

    router.get('/', (_req, res) => {
        const db = readDB()
        res.json(db[collection] || [])
    })

    router.get('/:id', (req, res) => {
        const db = readDB()
        const item = (db[collection] || []).find((x) => x.id === req.params.id)
        if (!item) return res.status(404).json({ message: 'Not found' })
        res.json(item)
    })

    router.post('/', auth, (req, res) => {
        const db = readDB()
        const item = { id: uid(collection[0] + '_'), ...req.body, createdAt: new Date().toISOString() }
        db[collection] = db[collection] || []
        db[collection].push(item)
        writeDB(db)
        res.status(201).json(item)
    })

    router.put('/:id', auth, (req, res) => {
        const db = readDB()
        const list = db[collection] || []
        const idx = list.findIndex((x) => x.id === req.params.id)
        if (idx === -1) return res.status(404).json({ message: 'Not found' })
        list[idx] = { ...list[idx], ...req.body, id: list[idx].id }
        db[collection] = list
        writeDB(db)
        res.json(list[idx])
    })

    router.delete('/:id', auth, (req, res) => {
        const db = readDB()
        const list = db[collection] || []
        const idx = list.findIndex((x) => x.id === req.params.id)
        if (idx === -1) return res.status(404).json({ message: 'Not found' })
        const [removed] = list.splice(idx, 1)
        db[collection] = list
        writeDB(db)
        res.json(removed)
    })

    return router
}

app.use('/api/orders', crud('orders'))
app.use('/api/tables', crud('tables'))
app.use('/api/menu', crud('menu'))

// ---------- error handler ----------
app.use((err, _req, res, _next) => {
    console.error(err)
    res.status(500).json({ message: err.message || 'Server error' })
})

app.listen(PORT, () => {
    console.log(`Nimbus backend running on http://localhost:${PORT}`)
})
