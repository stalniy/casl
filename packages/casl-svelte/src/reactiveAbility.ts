import type { AnyAbility, RawRuleOf } from '@casl/ability';
import { createSubscriber } from 'svelte/reactivity';

export function reactiveAbility<T extends AnyAbility>(ability: T): ReactiveAbility<T> {
  const subscribe = createSubscriber(invalidate => ability.on('updated', invalidate));

  return {
    can(...args) {
      subscribe();
      return ability.can(...args);
    },
    cannot(...args) {
      subscribe();
      return ability.cannot(...args);
    },
    relevantRuleFor(...args) {
      subscribe();
      return ability.relevantRuleFor(...args);
    },
    update(rules) {
      ability.update(rules);
    },
  };
}

export interface ReactiveAbility<T extends AnyAbility> {
  can: T['can'];
  cannot: T['cannot'];
  relevantRuleFor: T['relevantRuleFor'];
  update(rules: RawRuleOf<T>[]): void;
}
