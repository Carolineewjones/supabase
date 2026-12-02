// Signing in and out, for real this time.
//
// Supabase keeps track of who is signed in. The provider below listens for
// changes (sign in, sign out, page reload) and hands the current user to any
// page that asks with useUser().

import { createContext, useContext, useEffect, useState } from 'react'
import { supabase } from './supabase.js'

const UserContext = createContext(undefined)

export function AuthProvider({ children }) {
  // undefined = still checking, null = signed out, object = signed in
  const [user, setUser] = useState(undefined)

  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => {
      setUser(data.session?.user ?? null)
    })

    const { data } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null)
    })

    return () => data.subscription.unsubscribe()
  }, [])

  return <UserContext.Provider value={user}>{children}</UserContext.Provider>
}

export function useUser() {
  return useContext(UserContext)
}

export async function signUp(email, password) {
  const { error } = await supabase.auth.signUp({ email, password })
  if (error) throw new Error(friendlyAuthError(error))
}

export async function signIn(email, password) {
  const { error } = await supabase.auth.signInWithPassword({ email, password })
  if (error) throw new Error(friendlyAuthError(error))
}

export async function signOut() {
  const { error } = await supabase.auth.signOut()
  if (error) throw new Error(friendlyAuthError(error))
}

// Turns Supabase's technical messages into something a person can act on.
function friendlyAuthError(error) {
  const message = (error.message ?? '').toLowerCase()

  if (message.includes('invalid login credentials')) {
    return 'That email and password don\u2019t match an account. Check them and try again.'
  }
  if (message.includes('already registered') || message.includes('already been registered')) {
    return 'There is already an account with that email. Try signing in instead.'
  }
  if (message.includes('password should be') || message.includes('password is too short')) {
    return 'That password is too short. Use at least 6 characters.'
  }
  if (message.includes('unable to validate email') || message.includes('invalid email')) {
    return 'That email address doesn\u2019t look right. Check it and try again.'
  }
  if (message.includes('email not confirmed')) {
    return 'Please confirm your email first: click the link Supabase sent you.'
  }
  if (message.includes('email rate limit') || message.includes('rate limit')) {
    return 'Too many tries just now. Please wait a minute and try again.'
  }
  return error.message ?? 'Something went wrong. Please try again.'
}
