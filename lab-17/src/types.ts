import type { BookSchema, GenreSchema } from './api/books'
import type { z } from 'zod'

export type Genre = z.infer<typeof GenreSchema>
export type Book = z.infer<typeof BookSchema>
export type Suggestion = {
  title: string
  author: string
  email: string
}
export type GenreFilter = Genre | 'all'
