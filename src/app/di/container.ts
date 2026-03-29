import { PostStore } from "../../entities/post/post.store"
import { createContainer } from "../../shared/react/createContainer"
import { QueryClient } from "@tanstack/react-query"

export const appContainer = createContainer((container) => {
    container.load()
})

appContainer.bind(PostStore).toSelf()
appContainer.bind(QueryClient).toConstantValue(new QueryClient())