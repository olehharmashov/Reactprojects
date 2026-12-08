import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'
import { expectNoAxeViolations } from '../../tests/axe'
import { SuggestionForm } from './SuggestionForm'
import type { Suggestion } from '../types'

describe('SuggestionForm', () => {
  it('позначає порожні поля невалідними й пов’язує їх з описами помилок', async () => {
    const user = userEvent.setup()
    render(<SuggestionForm onSubmit={vi.fn()} />)

    await user.click(screen.getByRole('button', { name: 'Запропонувати' }))

    const title = screen.getByLabelText('Назва')
    const author = screen.getByLabelText('Автор')
    const email = screen.getByLabelText('Ваш email')

    expect(title).toBeInvalid()
    expect(title).toHaveAccessibleDescription('Вкажіть назву книжки')
    expect(author).toBeInvalid()
    expect(author).toHaveAccessibleDescription('Вкажіть автора')
    expect(email).toBeInvalid()
    expect(email).toHaveAccessibleDescription('Вкажіть email')
  })

  it('не надсилає форму без автора', async () => {
    const user = userEvent.setup()
    const onSubmit = vi
      .fn<(suggestion: Suggestion) => Promise<void>>()
      .mockResolvedValue(undefined)
    render(<SuggestionForm onSubmit={onSubmit} />)

    await user.type(screen.getByLabelText('Назва'), 'Космос')
    await user.type(screen.getByLabelText('Ваш email'), 'reader@example.com')
    await user.click(screen.getByRole('button', { name: 'Запропонувати' }))

    expect(onSubmit).not.toHaveBeenCalled()
  })

  it('надсилає заповнені поля й показує подяку', async () => {
    const user = userEvent.setup()
    const onSubmit = vi
      .fn<(suggestion: Suggestion) => Promise<void>>()
      .mockResolvedValue(undefined)
    render(<SuggestionForm onSubmit={onSubmit} />)

    await user.type(screen.getByLabelText('Назва'), 'Космос')
    await user.type(screen.getByLabelText('Автор'), 'Карл Саган')
    await user.type(screen.getByLabelText('Ваш email'), 'reader@example.com')
    await user.click(screen.getByRole('button', { name: 'Запропонувати' }))

    expect(onSubmit).toHaveBeenCalledWith({
      title: 'Космос',
      author: 'Карл Саган',
      email: 'reader@example.com',
    })
    expect(await screen.findByRole('status')).toHaveTextContent(
      'Дякуємо! Ми розглянемо вашу пропозицію.',
    )
  })

  it('не має порушень доступності, коли показано помилки', async () => {
    const user = userEvent.setup()
    const { container } = render(<SuggestionForm onSubmit={vi.fn()} />)

    await user.click(screen.getByRole('button', { name: 'Запропонувати' }))
    await expectNoAxeViolations(container)
  })
})
