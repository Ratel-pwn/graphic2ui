import express from 'express'
import cors from 'cors'
import fs from 'fs'
import path from 'path'
import { fileURLToPath } from 'url'

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)

const app = express()
app.use(cors())
app.use(express.json())

const DOCS_DIR = path.join(__dirname, 'docs')

// Serve static files from client dist directory in production
if (process.env.NODE_ENV === 'production') {
	const clientDistPath = path.join(__dirname, '../client/dist')
	app.use(express.static(clientDistPath))
}

// Utility: read docs tree
function readDocsTree(dir, base = '') {
	const entries = fs.readdirSync(dir, { withFileTypes: true })
	const tree = []
	for (const entry of entries) {
		if (entry.name.startsWith('.')) continue
		const full = path.join(dir, entry.name)
		const rel = path.posix.join(base, entry.name)
		if (entry.isDirectory()) {
			tree.push({
				type: 'dir',
				name: entry.name,
				path: rel,
				children: readDocsTree(full, rel)
			})
		} else if (entry.isFile() && /\.mdx?$/.test(entry.name)) {
			const content = fs.readFileSync(full, 'utf-8')
			const title = (content.match(/^#\s+(.+)$/m) || [,'Untitled'])[1]
			tree.push({ type: 'file', name: entry.name, title, path: rel })
		}
	}
	return tree
}

// API Routes
app.get('/api/docs/tree', (req, res) => {
	try {
		if (!fs.existsSync(DOCS_DIR)) return res.json([])
		const tree = readDocsTree(DOCS_DIR)
		res.json(tree)
	} catch (e) {
		console.error('Error reading docs tree:', e)
		res.status(500).json({ error: 'Failed to read docs tree' })
	}
})

app.get('/api/docs', (req, res) => {
	const relPath = req.query.path
	if (!relPath || typeof relPath !== 'string') {
		return res.status(400).json({ error: 'path query required' })
	}
	
	const target = path.join(DOCS_DIR, relPath)
	if (!target.startsWith(DOCS_DIR)) {
		return res.status(400).json({ error: 'Invalid path' })
	}
	
	if (!fs.existsSync(target)) {
		return res.status(404).json({ error: 'Not found' })
	}
	
	try {
		const content = fs.readFileSync(target, 'utf-8')
		res.json({ content })
	} catch (e) {
		console.error('Error reading file:', e)
		res.status(500).json({ error: 'Failed to read file' })
	}
})

// Health check endpoint
app.get('/api/health', (req, res) => {
	res.json({ status: 'ok', timestamp: new Date().toISOString() })
})

// Catch all handler for SPA routing in production
if (process.env.NODE_ENV === 'production') {
	app.get('*', (req, res) => {
		const clientDistPath = path.join(__dirname, '../client/dist')
		res.sendFile(path.join(clientDistPath, 'index.html'))
	})
}

const PORT = process.env.PORT || 4000
app.listen(PORT, () => {
	console.log(`🚀 Server listening on http://localhost:${PORT}`)
	console.log(`📚 Docs directory: ${DOCS_DIR}`)
	console.log(`🌍 Environment: ${process.env.NODE_ENV || 'development'}`)
})
