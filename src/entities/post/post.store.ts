import { makeAutoObservable } from "mobx"
import { MobxQuery } from "../../shared/mobx-reactQuery/mobxQuery"
import type { Post } from "./model/types"
import { inject, injectable } from "inversify"
import { QueryClient } from "@tanstack/react-query"

@injectable()
export class PostStore {
  search = ""
  postQuery: MobxQuery<Post[]>

  constructor(@inject(QueryClient) private queryClient: QueryClient) {
    this.postQuery = new MobxQuery<Post[], Error, Post[], Post[]>(
      () => ({
        queryKey: ["posts"],
        queryFn: async () => {
          const res = await fetch("http://localhost:3001/posts")
          
          if (!res.ok) {
            throw new Error("Failed to fetch posts")
          }
          const posts = await res.json()

          return posts
        },
        staleTime: 1000,
      }),
      this.queryClient
    )

    makeAutoObservable(this)
  }

  get posts(): Post[] {
    return this.postQuery.result().data || []
  }

  get isLoading(): boolean {
    return this.postQuery.result().isPending
  }
}