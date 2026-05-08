import { createFileRoute } from '@tanstack/react-router'
import Signup from '../components/SignupBox'

export const Route = createFileRoute('/signup')({
  component: Signup,
})

