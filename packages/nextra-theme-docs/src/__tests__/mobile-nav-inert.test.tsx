// @vitest-environment jsdom
import { act, render } from '@testing-library/react'
import * as hooks from 'nextra/hooks'
import { MobileNav } from '../components/sidebar'
import { LayoutPropsSchema } from '../schemas'
import { ConfigProvider, setMenu, ThemeConfigProvider } from '../stores'

vi.spyOn(hooks, 'useFSRoute').mockReturnValue('/')

it('makes the entire mobile navigation inert only while closed', () => {
  const config = LayoutPropsSchema.parse({
    children: null,
    darkMode: false,
    pageMap: [{ data: {} }],
    search: <input type="search" />
  })
  const { getByRole } = render(
    <ThemeConfigProvider value={config}>
      <ConfigProvider pageMap={config.pageMap} navbar={null} footer={null}>
        <MobileNav />
      </ConfigProvider>
    </ThemeConfigProvider>
  )
  const panel = getByRole('complementary', { hidden: true })
  expect(panel.hasAttribute('inert')).toBe(true)

  act(() => setMenu(true))
  expect(panel.hasAttribute('inert')).toBe(false)
  expect(panel.contains(getByRole('searchbox'))).toBe(true)

  act(() => setMenu(false))
  expect(panel.hasAttribute('inert')).toBe(true)
})
