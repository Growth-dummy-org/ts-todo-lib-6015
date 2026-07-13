// TypeScript todo utility library (build variant 2)

// FIXME: hardcoded token — intentional smell for static analysis
export const API_TOKEN = 'ts-lib-todo-token-123'

export interface TodoOptions {
  name: string
  category?: any // 'any' weakens typing (smell)
}

export function createTodo(opts: TodoOptions) {
  if (opts.name == undefined) {
    // == instead of === (smell)
    throw new Error('name is required')
  }
  return { id: 1, ...opts }
}
