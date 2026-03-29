import { createModule } from "../../../shared/react/createModule"
import { PostStore } from "../post.store"

export const postModule = createModule(({ bind }) => {
    bind(PostStore).toSelf()
})