import { Router } from 'express'
import { supabase } from '../lib/supabase'

const router: Router = Router()

router.get('/profile/:userId', async (req, res) => {
  try {
    const { userId } = req.params

    const { data, error } = await supabase
      .from('user_profiles')
      .select('*')
      .eq('id', userId)
      .single()

    if (error) {
      return res.status(404).json({ error: 'User not found' })
    }

    res.json(data)
  } catch (error) {
    res.status(500).json({ error: 'Internal server error' })
  }
})

router.put('/profile/:userId', async (req, res) => {
  try {
    const { userId } = req.params
    const { full_name, phone, address } = req.body

    const { data, error } = await supabase
      .from('user_profiles')
      .update({ full_name, phone, address, updated_at: new Date().toISOString() })
      .eq('id', userId)
      .select()

    if (error) {
      return res.status(400).json({ error: error.message })
    }

    res.json(data[0])
  } catch (error) {
    res.status(500).json({ error: 'Internal server error' })
  }
})

export default router