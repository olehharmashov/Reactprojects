import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { http, HttpResponse } from 'msw'
import { describe, expect, it } from 'vitest'
import { expectNoAxeViolations } from '../tests/axe'
import { server } from '../tests/server'
import { App } from './App'

describe('App', () => {
  it('показує завантаження, а потім дванадцять книжок', async () => {
    render(<App />)

    expect(screen.getByText('Завантажуємо книжки…')).toBeInTheDocument()
    expect(await screen.findAllByRole('article')).toHaveLength(12)
  })

  it('залишає в каталозі книжки, що відповідають пошуку', async () => {
    const user = userEvent.setup()
    render(<App />)

    await screen.findAllByRole('article')
    await user.type(
      screen.getByRole('searchbox', { name: 'Пошук за назвою або автором' }),
      'Космос',
    )

    expect(
      await screen.findByRole('article', { name: 'Космос' }),
    ).toBeInTheDocument()
    expect(await screen.findAllByRole('article')).toHaveLength(1)
  })

  it('залишає в каталозі книжки обраного жанру', async () => {
    const user = userEvent.setup()
    render(<App />)

    await screen.findAllByRole('article')
    await user.selectOptions(screen.getByLabelText('Жанр'), 'science')

    expect(await screen.findAllByRole('article')).toHaveLength(3)
    expect(screen.getByRole('article', { name: 'Космос' })).toBeInTheDocument()
  })

  it('оновлює кількість обраних після натискання кнопки картки', async () => {
    const user = userEvent.setup()
    render(<App />)

    const card = await screen.findByRole('article', { name: 'Космос' })
    await user.click(
      within(card).getByRole('button', { name: 'В обране', pressed: false }),
    )

    expect(screen.getByText('Обране: 1')).toBeInTheDocument()
  })

  it('показує помилку й завантажує книжки повторно після спроби', async () => {
    const user = userEvent.setup()
    server.use(
      http.get('/api/books', () => new HttpResponse(null, { status: 500 }), {
        once: true,
      }),
    )
    render(<App />)

    expect(await screen.findByRole('alert')).toBeInTheDocument()
    await user.click(screen.getByRole('button', { name: 'Спробувати ще' }))

    expect(await screen.findAllByRole('article')).toHaveLength(12)
  })

  it('не має порушень доступності після завантаження каталогу', async () => {
    const { container } = render(<App />)

    await screen.findAllByRole('article')
    await expectNoAxeViolations(container)
  })
})
