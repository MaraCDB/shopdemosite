import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/demo/nature')({
  component: RouteComponent,
})

function RouteComponent() {
  return <div>Hello "/demo/nature"!</div>
}
