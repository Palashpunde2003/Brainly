import { createFileRoute } from '@tanstack/react-router'
import DashboardLayout from '../layouts/DashboardLayout'

export const Route = createFileRoute('/dashboard')({
  component: DashboardLayoutWrapper,
})

function DashboardLayoutWrapper() {
  return (
    <DashboardLayout />
  )
}