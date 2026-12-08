import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'
import { BookCard } from './BookCard'
import type { Book } from '../types'

const book: Book = {
  id: 'cosmos',
  title: 'Космос',
  author: 'Карл Саган',
  year: 1980,
  genre: 'science',
}

describe('BookCard', () => {
  it('показує назву як заголовок, автора і рік видання', () => {
    render(
      <BookCard book={book} isFavorite={false} onToggleFavorite={vi.fn()} />,
    )

    expect(screen.getByRole('heading', { name: 'Космос' })).toBeInTheDocument()
    expect(screen.getByText('Карл Саган, 1980')).toBeInTheDocument()
  })

  it('відображає стан обраного за пропсом isFavorite', () => {
    const { rerender } = render(
      <BookCard book={book} isFavorite={false} onToggleFavorite={vi.fn()} />,
    )

    expect(
      screen.getByRole('button', { name: 'В обране', pressed: false }),
    ).toBeInTheDocument()

    rerender(<BookCard book={book} isFavorite onToggleFavorite={vi.fn()} />)

    expect(
      screen.getByRole('button', { name: 'В обране', pressed: true }),
    ).toBeInTheDocument()
  })

  it('передає id книжки у onToggleFavorite при натисканні', async () => {
    const user = userEvent.setup()
    const onToggleFavorite = vi.fn()
    render(
      <BookCard
        book={book}
        isFavorite={false}
        onToggleFavorite={onToggleFavorite}
      />,
    )

    await user.click(screen.getByRole('button', { name: 'В обране' }))

    expect(onToggleFavorite).toHaveBeenCalledWith('cosmos')
  })
})
