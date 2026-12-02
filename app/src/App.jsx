import { Navigate, Route, Routes } from 'react-router-dom'
import TodosPage from './pages/TodosPage.jsx'
import SignInPage from './pages/SignInPage.jsx'
import SignUpPage from './pages/SignUpPage.jsx'
import { useUser } from './lib/auth.jsx'

// One page per address:
//   /          the todo list (signed-in people only)
//   /signin    sign in
//   /signup    create an account
export default function App() {
  const user = useUser()

  // Still checking with Supabase whether someone is signed in.
  if (user === undefined) return null

  return (
    <Routes>
      <Route path="/" element={user ? <TodosPage /> : <Navigate to="/signin" replace />} />
      <Route path="/signin" element={user ? <Navigate to="/" replace /> : <SignInPage />} />
      <Route path="/signup" element={user ? <Navigate to="/" replace /> : <SignUpPage />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}
