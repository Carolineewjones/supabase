// Where the todos are kept: the `todos` table in our Supabase database.
// The database fills in whose todo it is (user_id), so the app never sends it,
// and the database rules hand each person only their own rows.

import { supabase } from './supabase.js'

function check(error) {
  if (error) throw error
}

export async function listTodos() {
  const { data, error } = await supabase
    .from('todos')
    .select('*')
    .order('created_at', { ascending: true })
  check(error)
  return data
}

export async function addTodo(title) {
  const { data, error } = await supabase
    .from('todos')
    .insert({ title })
    .select()
    .single()
  check(error)
  return data
}

export async function updateTodo(id, changes) {
  const { error } = await supabase.from('todos').update(changes).eq('id', id)
  check(error)
}

export async function deleteTodo(id) {
  const { error } = await supabase.from('todos').delete().eq('id', id)
  check(error)
}
