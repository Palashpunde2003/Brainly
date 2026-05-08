import { createFileRoute } from '@tanstack/react-router'
import Login from '../components/LoginBox'

export const Route = createFileRoute('/login')({
  component: Login,
})
