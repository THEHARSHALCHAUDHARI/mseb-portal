import express from 'express'
import cors from 'cors'
import authRoutes from './src/routes/auth'
import userRoutes from './src/routes/users'
import transactionRoutes from './src/routes/transactions'

const app = express()
const PORT = process.env.PORT || 3001

// Middleware
app.use(cors())
app.use(express.json())

// Routes
app.use('/api/auth', authRoutes)
app.use('/api/users', userRoutes)
app.use('/api/transactions', transactionRoutes)

// Health check
app.get('/health', (req, res) => {
  res.json({ status: 'OK', timestamp: new Date().toISOString() })
})

app.listen(PORT, () => {
  console.log(`Backend server running on port ${PORT}`)
})