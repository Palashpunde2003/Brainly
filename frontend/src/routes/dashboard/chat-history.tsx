import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/dashboard/chat-history')({
  component: RouteComponent,
})

function RouteComponent() {
  return <div>Hello "/dashboard/chat-history"!</div>
}
