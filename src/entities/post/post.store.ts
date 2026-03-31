import { makeAutoObservable } from "mobx"
import { MobxQuery } from "../../shared/mobx-reactQuery/mobxQuery"
import type { Post, PostFilterKeys, PostFilters } from "./model/types"
import { inject, injectable } from "inversify"
import { QueryClient } from "@tanstack/react-query"
import { MobxMutation } from "../../shared/mobx-reactQuery/mobxMutation"
import { debounceReaction } from "../../shared/lib/debounceReaction"

@injectable()
export class PostStore {
  filters: PostFilters = {
    search: '',
    sortOrder: 'asc'
  }
  debouncedSearch = ''

  postQuery: MobxQuery<Post[]>
  createPost: MobxMutation<Post, Error, Omit<Post, 'id'>>
  private disposeDebounce?: () => void

  constructor(@inject(QueryClient) private queryClient: QueryClient) {
    this.postQuery = new MobxQuery<Post[], Error, Post[], Post[]>(
      () => ({
        queryKey: ["posts", this.debouncedSearch, this.filters.sortOrder],
        queryFn: async () => {
          const queryParams = this.buildQueryParams()
          const res = await fetch(`http://localhost:3001/posts?${queryParams}`)
          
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

    this.createPost = new MobxMutation<Post, Error, Omit<Post, 'id'>>(
     {
        mutationFn: async (newPost) => {
            const response = await fetch(`http://localhost:3001/posts`,{
                method: "POST",
                headers: {"Content-Type":"application/json"},
                body: JSON.stringify(newPost)
            })

            if (!response.ok){
                throw new Error("Failed to create post")
            }

            const post = await response.json()
            return post
        },
        onSuccess: (createdPost) => {
            console.log("Created post: ", createdPost)
            this.queryClient.invalidateQueries({queryKey: ["posts"]})
        }
     },
     this.queryClient
    )

    makeAutoObservable(this)

    this.disposeDebounce = debounceReaction(
        () => this.filters.search,
        (search) => {
            this.debouncedSearch = search
        },
        400
    )
  }

  private buildQueryParams(): string {
    const params = new URLSearchParams()

    if (this.debouncedSearch.trim() !== "") {
        params.append("q", this.debouncedSearch)
    }

    params.append("_sort", "title")
    params.append("_order", this.filters.sortOrder)

    return params.toString()
  }

  get posts(): Post[] {
    return this.postQuery.result().data || []
  }

  get isLoading(): boolean {
    return this.postQuery.result().isPending
  }

  setFilter<Key extends PostFilterKeys, Value extends PostFilters[Key]>
    (key: Key, value: Value): void {
        this.filters[key] = value
  }

  destroy(){
    this.disposeDebounce?.()
  }
}

