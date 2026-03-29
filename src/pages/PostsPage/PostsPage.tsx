import { PostStore } from "../../entities/post/post.store"
import { useInjection } from "../../shared/react/DiContainerProvider"
import { observer } from "mobx-react-lite"

export const PostsPage = observer(() => {
    console.log('post page render')
    const postStore = useInjection(PostStore)
    
    return  (
    <>
        Posts page
        <br />
        {postStore.isLoading && "Loading posts.."}
        <br />
        {postStore.posts.map(p => <li key={p.id}>{p.title}, views: {p.views}</li>)}
    </>
    )
})