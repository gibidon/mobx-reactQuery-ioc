import {
  MutationObserver,
  type MutationObserverOptions,
  type MutationObserverResult,
  QueryClient,
} from "@tanstack/react-query"
import { createAtom, makeObservable, computed } from "mobx"

export class MobxMutation<
  TData = unknown,
  TError = unknown,
  TVariables = void,
  TContext = unknown
> {
  private atom = createAtom(
    "MobxMutation",
    () => this.startTracking(),
    () => this.stopTracking()
  )

  private observer: MutationObserver<TData, TError, TVariables, TContext>
  private unsubscribe?: () => void

  private options: MutationObserverOptions<
    TData,
    TError,
    TVariables,
    TContext
  >
  private queryClient: QueryClient

  constructor(
    options: MutationObserverOptions<
      TData,
      TError,
      TVariables,
      TContext
    >,
    queryClient: QueryClient
  ) {
    this.options = options
    this.queryClient = queryClient

    this.observer = new MutationObserver(this.queryClient, this.options)

    makeObservable(this, {
      data: computed,
      error: computed,
      isPending: computed,
      isSuccess: computed,
      isError: computed,
    })
  }

  mutate(variables: TVariables) {
    return this.observer.mutate(variables)
  }

  result(): MutationObserverResult<TData, TError, TVariables, TContext> {
    this.atom.reportObserved()
    return this.observer.getCurrentResult()
  }

  get data(): TData | undefined {
    return this.result().data
  }

  get error(): TError | null {
    return this.result().error ?? null
  }

  get isPending(): boolean {
    return this.result().isPending
  }

  get isSuccess(): boolean {
    return this.result().isSuccess
  }

  get isError(): boolean {
    return this.result().isError
  }

  private startTracking() {
    this.unsubscribe = this.observer.subscribe(() => {
      this.atom.reportChanged()
    })
  }

  private stopTracking() {
    this.unsubscribe?.()
  }
}