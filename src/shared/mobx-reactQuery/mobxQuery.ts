import {
  QueryClient,
  QueryObserver,
  type DefaultError,
  type QueryKey,
  type QueryObserverOptions,
  type QueryObserverResult,
} from "@tanstack/react-query"
import { computed, createAtom, makeObservable, reaction } from "mobx"

export class MobxQuery<
  TQueryFnData = unknown,
  TError = DefaultError,
  TData = TQueryFnData,
  TQueryData = TQueryFnData,
  TQueryKey extends QueryKey = QueryKey
> {
  private atom = createAtom(
    "MobxQuery",
    () => this.startTracking(),
    () => this.stopTracking()
  )

  private queryObserver: QueryObserver<
    TQueryFnData,
    TError,
    TData,
    TQueryData,
    TQueryKey
  >

  private unsubscribe: (() => void) | undefined

  private getOptions: () => QueryObserverOptions<
    TQueryFnData,
    TError,
    TData,
    TQueryData,
    TQueryKey
  >

  private queryClient: QueryClient

  constructor(
    getOptions: () => QueryObserverOptions<
      TQueryFnData,
      TError,
      TData,
      TQueryData,
      TQueryKey
    >,
    queryClient: QueryClient
  ) {
    this.getOptions = getOptions
    this.queryClient = queryClient

    this.queryObserver = new QueryObserver(
      this.queryClient,
      this.defaultQueryOptions
    )

    makeObservable(this, {
        data: computed
    })
  }

  result(): QueryObserverResult<TData, TError> {
    this.atom.reportObserved()
    this.queryObserver.setOptions(this.defaultQueryOptions)
    return this.queryObserver.getOptimisticResult(this.defaultQueryOptions)
  }

  get data(): TData{
    const data = this.result().data

    if (!data){
        throw this.queryObserver.fetchOptimistic(this.defaultQueryOptions)
    }

    return data
  }


  private startTracking() {
    const unsubscribeObserver = this.queryObserver.subscribe(() => {
      this.atom.reportChanged()
    })

    const unsubscribeReaction  = reaction(() => this.defaultQueryOptions, () => {
        this.queryObserver.setOptions(this.defaultQueryOptions)
    })

    this.unsubscribe = () => {
        unsubscribeObserver()
        unsubscribeReaction()
    }
  }

  private stopTracking() {
    this.unsubscribe?.()
  }


  private get defaultQueryOptions() {
    return this.queryClient.defaultQueryOptions(this.getOptions())
  }
}