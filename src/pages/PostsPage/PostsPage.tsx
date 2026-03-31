import type { ChangeEvent } from "react"
import { PostStore } from "../../entities/post/post.store"
import { CreatePostForm } from "../../entities/post/ui/CreatePostForm/CreatePostForm"
import { useInjection } from "../../shared/react/DiContainerProvider"
import { observer } from "mobx-react-lite"

export const PostsPage = observer(() => {
    console.log('post page render')
    const postStore = useInjection(PostStore)

    console.log('posts: ',postStore.posts)

    return  (
    <>
        Posts page
        <br />
        {postStore.isLoading && "Loading posts.."}
        <br />
        {postStore.posts.map(p => <li key={p.id}>{p.title}, views: {p.views}</li>)}
        <CreatePostForm onSubmit={(post) => postStore.createPost.mutate(post)}/>
        <hr />
        <input 
            type="text" 
            name="search" 
            value={postStore.filters.search} 
            onChange={(e: ChangeEvent<HTMLInputElement>) => {postStore.setFilter('search', e.target.value)}} />
    </>
    )
})