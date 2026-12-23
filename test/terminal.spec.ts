// @vitest-environment jsdom
import { beforeEach, expect, test, vi } from 'vitest'
import html from '../index.html?raw'
import { mount } from '../js/terminal'

let input: HTMLInputElement
const output = () => document.querySelector('#log')!.textContent
function type(value: string) {
  input.value = value
  input.dispatchEvent(new Event('input'))
}
function run(value: string) {
  type(value)
  input.form!.requestSubmit()
}
function key(value: string) {
  input.dispatchEvent(new KeyboardEvent('keydown', { key: value }))
}

beforeEach(() => {
  document.body.innerHTML = new DOMParser().parseFromString(html, 'text/html').body.innerHTML
  vi.stubGlobal('matchMedia', () => ({ matches: false }))
  HTMLElement.prototype.scrollIntoView = vi.fn()
  mount({ basics: { name: 'Ada' }, volunteer: [{ organization: 'Library' }],
    certificates: [{ name: 'First aid' }] })
  input = document.querySelector('input')!
})

test('clicks, typed groups, direct commands and full résumé', () => {
  document.querySelector<HTMLButtonElement>('.shortcut')!.click()
  expect(output()).toContain('Ada')
  run(' EXPERIENCE ')
  expect(output()).toContain('Library')
  run('achievements')
  expect(output()).toContain('First aid')
  run('work')
  expect(output()).toContain('No entries')
  run('clear')
  expect(output()).toBe('')
  run('certificates')
  expect(output()).toContain('First aid')
  run('resume')
  expect(document.querySelectorAll('.result:last-child section')).toHaveLength(3)
})
test('history restores draft and completion handles ambiguity', () => {
  run('help')
  type('exp')
  key('ArrowUp')
  expect(input.value).toBe('help')
  key('ArrowDown')
  key('Tab')
  expect(input.value).toBe('experience')
  type('a')
  key('Tab')
  expect(document.querySelector('#suggestions')!.textContent).toContain('about')
  key('Escape')
  expect(input.value).toBe('')
})
test('built-ins and custom commands only run by name', () => {
  run('about')
  run('example')
  expect(output()).toContain('terminal-resume')
  expect(output()).toContain('example command')
  run('constructor')
  run('<img src=x>')
  expect(output()?.match(/Unknown command/g)).toHaveLength(2)
  expect(document.querySelector('#log img')).toBeNull()
})
test('printing uses the full résumé even with no command history', () => {
  vi.stubGlobal('print', vi.fn())
  document.querySelector<HTMLButtonElement>('#print')!.click()
  expect(window.print).toHaveBeenCalledOnce()
  expect(document.querySelectorAll('#paper section')).toHaveLength(3)
})
