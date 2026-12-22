import { TodoForm } from '#/components/todo-form'
import TodoList from '#/components/todo-list'
import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/_home/')({
  component: RouteComponent,
})

function RouteComponent() {
  return <div className='flex flex-col items-center justify-center min-h-screen'>
    <TodoForm/>
    <TodoList/>
  </div>
}
