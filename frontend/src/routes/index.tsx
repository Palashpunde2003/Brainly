import { createFileRoute } from '@tanstack/react-router'
import DashboardHeader from '../components/DashboardHeader'

export const Route = createFileRoute('/')({
  component: () => (
    <div>
      <DashboardHeader />
    </div>
  ),
});
