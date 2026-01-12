import type { Cover } from "./cover";

export interface Project {
    id: number,
    user_id: number,
    title: String,
    description: String,
    created_at: String,
    cover: Cover
}
