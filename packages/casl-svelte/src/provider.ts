import type { AnyAbility } from '@casl/ability';
import { getContext, setContext } from 'svelte';
import { reactiveAbility, type ReactiveAbility } from './reactiveAbility.ts';

const abilityContext = Symbol('casl.ability');

export function provideAbility<T extends AnyAbility>(ability: T): ReactiveAbility<T> {
  const proxy = reactiveAbility(ability);
  setContext(abilityContext, proxy);
  return proxy;
}

export function useAbility<T extends AnyAbility = AnyAbility>(): ReactiveAbility<T> {
  const proxy = getContext<ReactiveAbility<T> | undefined>(abilityContext);

  if (!proxy) {
    throw new Error('Cannot find `Ability` instance in the Context. Use `provideAbility` to provide it in a parent component.');
  }

  return proxy;
}
