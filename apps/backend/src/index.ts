import express, { Express, Request, Response } from 'express'
import cors from 'cors'

import authRouter from './routes/auth'
import usersRouter from './routes/users'
import transactionsRouter from './routes/transactions'

const app: Express = express()
const port = process.env.PORT || 3002

app.use(cors({
  origin: ['http://localhost:3000', 'http://localhost:3001'] 
}))


app.use(express.json())


app.use('/api/auth', authRouter)
app.use('/api/users', usersRouter)
app.use('/api/transactions', transactionsRouter)


app.get('/api', (req: Request, res: Response) => {
  res.send('MSEB Backend is running!')
})


app.listen(port, () => {
  console.log(`[server]: Backend server is running at http://localhost:${port}`)
})