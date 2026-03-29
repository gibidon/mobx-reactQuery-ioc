import type { ServiceIdentifier } from "inversify"
import type { PostStore } from "../../entities/post/post.store"

export const POST_STORE_TOKEN: ServiceIdentifier<PostStore> = Symbol.for("POST_STORE_TOKEN")