import { reaction } from "mobx"

export const debounceReaction = <T>(
  expression: () => T,
  effect: (value: T) => void,
  delay: number
) => {
  let timeout: ReturnType<typeof setTimeout>

  return reaction(expression, (value) => {
    clearTimeout(timeout)
    timeout = setTimeout(() => effect(value), delay)
  })
}