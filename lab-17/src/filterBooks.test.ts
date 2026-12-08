import { describe, expect, it } from 'vitest'
import { filterBooks } from './filterBooks'
import type { Book } from './types'

const books: Book[] = [
  {
    id: 'dune',
    title: 'Дюна',
    author: 'Френк Герберт',
    year: 1965,
    genre: 'science',
  },
  {
    id: 'forest',
    title: 'Лісова пісня',
    author: 'Леся Українка',
    year: 1911,
    genre: 'fantasy',
  },
  {
    id: 'history',
    title: 'Історія України',
    author: 'Іван Крип’якевич',
    year: 1990,
    genre: 'history',
  },
  {
    id: 'cosmos',
    title: 'Космос',
    author: 'Карл Саган',
    year: 1980,
    genre: 'science',
  },
]

describe('filterBooks', () => {
  it('знаходить книжку за частиною назви', () => {
    const result = filterBooks(books, 'Істор', 'all')

    expect(result.map((book) => book.title)).toEqual(['Історія України'])
  })

  it('знаходить книжку за частиною імені автора', () => {
    const result = filterBooks(books, 'Леся', 'all')

    expect(result.map((book) => book.title)).toEqual(['Лісова пісня'])
  })

  it('не залежить від регістру пошуку', () => {
    const result = filterBooks(books, 'ДЮН', 'all')

    expect(result.map((book) => book.title)).toEqual(['Дюна'])
  })

  it('залишає книжки лише обраного жанру', () => {
    const result = filterBooks(books, '', 'fantasy')

    expect(result.map((book) => book.title)).toEqual(['Лісова пісня'])
  })

  it('застосовує пошук і жанр одночасно', () => {
    const result = filterBooks(books, 'герб', 'science')

    expect(result.map((book) => book.title)).toEqual(['Дюна'])
  })

  it('повертає всі книжки для порожнього пошуку й усіх жанрів', () => {
    const result = filterBooks(books, '', 'all')

    expect(result.map((book) => book.title)).toEqual([
      'Дюна',
      'Лісова пісня',
      'Історія України',
      'Космос',
    ])
  })
})
