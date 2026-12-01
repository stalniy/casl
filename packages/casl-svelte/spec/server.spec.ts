import { describe, it, mock } from 'node:test'
import { expect } from 'expect'
import { render } from 'svelte/server'
import { Ability, createMongoAbility, subject, type AnyAbility } from '@casl/ability'
import type { ReactiveAbility } from '@casl/svelte'
import { fixtures } from './helpers.ts'

describe('Provider (SSR)', () => {
  it('exposes the four adapter methods', async () => {
    const ability = createMongoAbility([])
    const { adapter } = await setup({ ability })

    expect(Object.keys(adapter).sort()).toEqual(['can', 'cannot', 'relevantRuleFor', 'update'])
  })

  it('delegates destructured permission checks for matching and nonmatching subjects', async () => {
    const ability = createMongoAbility([
      { action: 'read', subject: 'Post', conditions: { owner: 1 }, reason: 'owner' },
      { action: 'read', subject: 'Post', fields: ['secret'], inverted: true },
    ])
    const { adapter } = await setup({ ability })
    const { can, cannot } = adapter

    expect(can('read', subject('Post', { owner: 1 }), 'title')).toBe(true)
    expect(cannot('read', subject('Post', { owner: 1 }), 'title')).toBe(false)
    expect(can('read', subject('Post', { owner: 2 }), 'title')).toBe(false)
    expect(cannot('read', subject('Post', { owner: 2 }), 'title')).toBe(true)
    expect(can('read', subject('Post', { owner: 1 }), 'secret')).toBe(false)
    expect(cannot('read', subject('Post', { owner: 1 }), 'secret')).toBe(true)
    expect(can('read', 'Post')).toBe(true)
    expect(cannot('read', 'Post')).toBe(false)
  })

  it('returns the original relevant rule and null when no rule matches', async () => {
    const ability = createMongoAbility([
      { action: 'read', subject: 'Post', conditions: { owner: 1 }, reason: 'owner' },
      { action: 'read', subject: 'Post', fields: ['secret'], inverted: true },
    ])
    const { adapter } = await setup({ ability })
    const { relevantRuleFor } = adapter
    const post = subject('Post', { owner: 1 })

    expect(relevantRuleFor('read', post, 'title')).toBe(ability.relevantRuleFor('read', post, 'title'))
    expect(relevantRuleFor('read', post, 'secret')).toBe(ability.relevantRuleFor('read', post, 'secret'))
    expect(relevantRuleFor('delete', 'Post')).toBeNull()
  })

  it('updates the supplied ability through a destructured update method', async () => {
    const ability = createMongoAbility([{ action: 'read', subject: 'Post' }])
    const { adapter } = await setup({ability})
    const { can, update } = adapter

    update([])
    expect(ability.can('read', 'Post')).toBe(false)
    expect(can('read', 'Post')).toBe(false)

    ability.update([{ action: 'read', subject: 'Post' }])

    expect(can('read', 'Post')).toBe(true)
  })

  it('preserves custom subject detection and condition matching', async () => {
    class Document {
      allowed = true
    }
    const ability = new Ability<[string, typeof Document | Document], { allowed: boolean }>([
      { action: 'read', subject: Document, conditions: { allowed: true } },
    ], {
      detectSubjectType: value => value.constructor as typeof Document,
      conditionsMatcher: conditions => value => value.allowed === conditions.allowed,
    })
    const { adapter } = await setup({ability})
    const item = new Document()

    expect(adapter.can('read', item)).toBe(true)
    expect(adapter.can('read', Object.assign(item, { allowed: false }))).toBe(false)
  })

  it('shares the provider adapter with all descendants', async () => {
    const ability = createMongoAbility([
      { action: 'read', subject: 'Post' },
    ])
    const { captured, body } = await setup({ ability })

    expect(captured.provider).toBe(captured.first)
    expect(captured.first).toBe(captured.second)
    expect(body).toMatch(new RegExp(`data-id="first">${[
      'allowed=true',
      'denied=false',
      'reason=none',
      'inline-check=true'
    ].join('\\s+')}</p>`))
  })

  it('isolates nested providers and independent server trees', async () => {
    const ability = createMongoAbility([{ action: 'read', subject: 'Post' }])
    const nestedAbility = createMongoAbility([])
    const first = await setup({ability, nestedAbility})
    const sibling = await setup({ ability: nestedAbility})

    expect(first.captured.nested).toBe(first.captured.nestedReader)
    expect(first.captured.first).not.toBe(first.captured.nested)
    expect(first.captured.first).not.toBe(sibling.captured.first)
    expect(first.body).toMatch(new RegExp(`data-id="nested">${[
      'allowed=false',
      'denied=true',
      'reason=none',
      'inline-check=false'].join('\\s+')
    }</p>`))
    expect(sibling.body).toMatch(new RegExp(`data-id="first">${[
      'allowed=false',
      'denied=true',
      'reason=none',
      'inline-check=false'
    ].join('\\s+')
    }</p>`))
  })

  it('does not subscribe to ability updates while rendering on the server', async () => {
    const ability = createMongoAbility([{ action: 'read', subject: 'Post' }])
    const nestedAbility = createMongoAbility([])
    const spy = mock.fn()

    ability.on('updated', spy)
    nestedAbility.on('updated', spy)

    await setup({ ability, nestedAbility })

    expect(spy.mock.callCount()).toBe(0)
  })

  it('explains how to provide an ability when a reader has no provider', async () => {
    const ability = createMongoAbility()
    const { Reader } = await setup({ ability })

    expect(() => render(Reader, { props: { id: 'missing' } }).body).toThrow(/provideAbility/)
  })

  async function setup<T extends AnyAbility>(input: {
    ability: T,
    nestedAbility?: T,
  }) {
    const { Tree, Reader } = await fixtures<T>('server')
    const captured: Record<string, ReactiveAbility<T>> = {}
    const { body } = render(Tree, {
      props: {
        ability: input.ability,
        nested: input.nestedAbility,
        capture: (name, adapter) => {
          captured[name] = adapter
        },
      }
    })
    return { adapter: captured.provider, captured, body, Reader }
  }
})
