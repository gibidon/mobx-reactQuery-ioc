export interface Post {
    id: number
    title: string
    views: number
}

export interface PostFilters {
    search: string
    sortOrder: 'asc' | 'desc'
}

export type PostFilterKeys = keyof PostFilters