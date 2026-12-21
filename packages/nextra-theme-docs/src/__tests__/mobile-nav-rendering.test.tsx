// @vitest-environment jsdom
import { act, render } from '@testing-library/react'
import * as hooks from 'nextra/hooks'
import { MobileNav } from '../components/sidebar'
import { LayoutPropsSchema } from '../schemas'
import { ConfigProvider, setMenu, ThemeConfigProvider } from '../stores'

vi.spyOn(hooks, 'useFSRoute').mockReturnValue('/')

it('mounts the mobile directory tree on first open and keeps it mounted', () => {
  const config = LayoutPropsSchema.parse({
    children: null,
    darkMode: false,
    pageMap: [{ name: 'guide', route: '/guide', title: 'Guide' }],
    search: <input type="search" />
  })
  const { getByRole, queryByRole } = render(
    <ThemeConfigProvider value={config}>
      <ConfigProvider pageMap={config.pageMap} navbar={null} footer={null}>
        <MobileNav />
      </ConfigProvider>
    </ThemeConfigProvider>
  )
  const search = getByRole('searchbox', { hidden: true })
  expect(queryByRole('link', { hidden: true })).toBeNull()

  act(() => setMenu(true))
  const link = getByRole('link', { name: 'Guide' })
  expect(getByRole('searchbox')).toBe(search)

  act(() => setMenu(false))
  expect(getByRole('link', { hidden: true })).toBe(link)
  act(() => setMenu(true))
  expect(getByRole('link')).toBe(link)
  act(() => setMenu(false))
})
