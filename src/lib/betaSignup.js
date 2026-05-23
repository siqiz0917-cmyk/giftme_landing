import { getSupabase, isSupabaseConfigured } from './supabase.js'

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

/** @typedef {'created' | 'already_exists'} WaitlistSignupStatus */

export class BetaSignupError extends Error {
  /**
   * @param {string} message
   * @param {{ userMessage?: string }} [options]
   */
  constructor(message, { userMessage } = {}) {
    super(message)
    this.name = 'BetaSignupError'
    this.userMessage = userMessage ?? 'Something went wrong. Please try again.'
  }
}

export function validateBetaEmail(value) {
  const trimmed = value.trim()
  if (!trimmed) return 'Enter your email to request access.'
  if (!EMAIL_RE.test(trimmed)) return 'Enter a valid email address.'
  return ''
}

/**
 * @param {string} email
 * @returns {Promise<{ status: WaitlistSignupStatus }>}
 */
export async function submitBetaEmail(email) {
  if (!isSupabaseConfigured()) {
    throw new BetaSignupError('Supabase env vars missing', {
      userMessage:
        'Waitlist is not configured yet. Add VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY to .env.',
    })
  }

  const supabase = getSupabase()
  if (!supabase) {
    throw new BetaSignupError('Supabase client unavailable', {
      userMessage: 'Unable to connect to the waitlist. Please try again.',
    })
  }

  const normalized = email.trim().toLowerCase()

  const { error } = await supabase.from('waitlist').insert({
    email: normalized,
    source: 'mobile_landing',
  })

  if (!error) {
    return { status: 'created' }
  }

  // Unique violation — email already on the waitlist
  if (error.code === '23505') {
    return { status: 'already_exists' }
  }

  throw new BetaSignupError(error.message, {
    userMessage: 'Could not save your email. Please try again in a moment.',
  })
}
