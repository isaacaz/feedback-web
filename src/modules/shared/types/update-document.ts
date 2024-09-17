export type UpdateDocument<T> = Partial<T> & {
  id: string
}