import { type AnyAbility, createMongoAbility } from "@casl/ability"
import { describe, it, type Mock, mock } from "node:test"
import { expect } from "expect"
import { flushSync, mount } from "svelte"
import { fixtures } from "./helpers.ts"
import { type ReactiveAbility } from "../src/index.ts"

describe('Provider (Browser)', () => {
  it('provides Ability instance to child component', async () => {
    const ability = createMongoAbility([
      { action: 'read', subject: 'Post' },
    ])
    const { root, captured } = await setup({ ability })

    expect(captured.provider).toBe(captured.first)
    expect(captured.first).toBe(captured.second)
    expect(readerText(root, 'first')).toBe('allowed=true denied=false reason=none inline-check=true')
  })

  it('throws when ability is not provided', async () => {
    const { Reader } = await fixtures('client')
    const target = document.createElement('div')

    expect(() => mount(Reader, { target, props: { id: 'missing' } })).toThrow(/Cannot find `Ability` instance/)
  })

  it('re-renders component when ability changes', async () => {
    const ability = createMongoAbility()
    const { root } = await setup({ ability })

    expect(readerText(root, 'first')).toBe('allowed=false denied=true reason=none inline-check=false')

    ability.update([{ action: 'read', subject: 'Post' }])
    flushSync()
    expect(readerText(root, 'first')).toBe('allowed=true denied=false reason=none inline-check=true')
  })

  it('updates checks when action, subject, or field changes', async () => {
    const ability = createMongoAbility([
      { action: 'read', subject: 'Post', reason: 'reader' },
      { action: 'edit', subject: 'Post', reason: 'editor' },
      { action: 'read', subject: 'Post', fields: ['secret'], inverted: true, reason: 'blocked' },
    ])
    const { root, component } = await setup({ ability })
    const first = () => readerText(root, 'first')

    expect(first()).toBe('allowed=true denied=false reason=reader inline-check=true')

    component.check('edit', 'Post')
    flushSync()
    expect(first()).toBe('allowed=true denied=false reason=editor inline-check=true')

    component.check('read', 'Post', 'secret')
    flushSync()
    expect(first()).toBe('allowed=false denied=true reason=blocked inline-check=false')

    component.check('read', 'Comment')
    flushSync()
    expect(first()).toBe('allowed=false denied=true reason=none inline-check=false')
  })

  it('releases the ability subscription after the last reader is removed', async () => {
    const ability = createMongoAbility([{ action: 'read', subject: 'Post' }])
    const originalAddEvent = ability.on.bind(ability)
    const subscriptions: Mock<() => void>[] = []

    ability.on = (event, handler) => {
      const unsubscribe = mock.fn(originalAddEvent(event, handler))
      subscriptions.push(unsubscribe)
      return unsubscribe
    }

    const { component } = await setup({ ability })
    expect(subscriptions).toHaveLength(1)

    component.toggleReaders({ showFirst: false, showSecond: true })
    flushSync()
    await Promise.resolve()
    expect(subscriptions).toHaveLength(1)
    expect(subscriptions[0].mock.callCount()).toBe(0)

    component.toggleReaders({ showFirst: false, showSecond: false })
    flushSync()
    await Promise.resolve()
    expect(subscriptions).toHaveLength(1)
    expect(subscriptions[0].mock.callCount()).toBe(1)
  })

  function readerText(root: HTMLElement, id: string) {
    return root.querySelector(`[data-id=${id}]`)?.textContent?.replace(/\s+/g, ' ').trim()
  }

  async function setup<T extends AnyAbility>(input: {
    ability: T,
  }) {
    const { Tree, Reader } = await fixtures<T>('client')
    const captured: Record<string, ReactiveAbility<T>> = {}
    const root = document.createElement('div')
    const component = mount(Tree, {
      target: root,
      props: {
        ability: input.ability,
        capture: (name, adapter) => {
          captured[name] = adapter
        },
      }
    })
    return { root, adapter: captured.provider, captured, component, Reader }
  }
})
