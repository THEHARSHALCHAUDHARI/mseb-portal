import { Router } from 'express'
import { supabase } from '../lib/supabase'

const router: Router = Router()

router.get('/user/:userId', async (req, res) => {
  try {
    const { userId } = req.params
    const { page = 1, limit = 10, type } = req.query

    const typeStr = Array.isArray(type) ? type[0] : type
    const typeFilter = typeStr ? String(typeStr) : null

    let query = supabase
      .from('transactions')
      .select('*')
      .eq('user_id', userId)
      .order('created_at', { ascending: false })

    if (typeFilter && typeFilter !== 'all') {
      query = query.eq('type', typeFilter)
    }

    const from = (Number(page) - 1) * Number(limit)
    const to = from + Number(limit) - 1

    const { data, error, count } = await query.range(from, to)

    if (error) {
      return res.status(400).json({ error: error.message })
    }

    res.json({
      transactions: data,
      pagination: {
        page: Number(page),
        limit: Number(limit),
        total: count
      }
    })
  } catch (error) {
    res.status(500).json({ error: 'Internal server error' })
  }
})

export default router