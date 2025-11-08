import { Router, Request, Response } from 'express'
import { supabase } from '../lib/supabase'

const router: Router = Router()

router.post('/login', async (req: Request, res: Response) => {
  try {
    const { email, password } = req.body

    const { data, error } = await supabase.auth.signInWithPassword({
      email,
      password,
    })

    if (error) {
      return res.status(400).json({ error: error.message })
    }

    const { data: profile, error: profileError } = await supabase
      .from('user_profiles')
      .select('*')
      .eq('id', data.user.id)
      .single()

    if (profileError) {
      return res.status(400).json({ error: 'Profile not found' })
    }

    res.json({
      user: {
        id: data.user.id,
        email: data.user.email,
        full_name: profile.full_name,
        member_id: profile.member_id,
        phone: profile.phone
      },
      session: data.session
    })
  } catch (error) {
    res.status(500).json({ error: 'Internal server error' })
  }
})

router.post('/logout', async (req: Request, res: Response) => {
  try {
    const { error } = await supabase.auth.signOut()
    
    if (error) {
      return res.status(400).json({ error: error.message })
    }

    res.json({ message: 'Logged out successfully' })
  } catch (error) {
    res.status(500).json({ error: 'Internal server error' })
  }
})

router.get('/session', async (req: Request, res: Response) => {
  try {
    const { data: { session }, error } = await supabase.auth.getSession()

    if (error || !session) {
      return res.status(401).json({ error: 'Not authenticated' })
    }

    const { data: profile, error: profileError } = await supabase
      .from('user_profiles')
      .select('*')
      .eq('id', session.user.id)
      .single()

    if (profileError) {
      return res.status(400).json({ error: 'Profile not found' })
    }

    res.json({
      user: {
        id: session.user.id,
        email: session.user.email,
        full_name: profile.full_name,
        member_id: profile.member_id,
        phone: profile.phone
      }
    })
  } catch (error) {
    res.status(500).json({ error: 'Internal server error' })
  }
})

export default router