import { execFileSync } from 'node:child_process';
import { readFile } from 'node:fs/promises';
import { registerHooks } from 'node:module';
import { compile } from 'svelte/compiler';
import type { Component } from 'svelte';
import type { AnyAbility, MongoAbility } from '@casl/ability';
import type { ReactiveAbility } from '@casl/svelte';

// load compiled svelte files via nodejs hooks
const files = new Map<string, string>();
registerHooks({
  resolve(specifier, context, nextResolve) {
    if (specifier === '@casl/svelte') {
      return {
        url: new URL('../src/index.ts', import.meta.url).href,
        shortCircuit: true,
      }
    }

    const url = new URL(specifier, context.parentURL ?? import.meta.url).href;
    if (files.has(url)) return { url, shortCircuit: true };
    return nextResolve(specifier, context);
  },
  load(url, context, nextLoad) {
    const source = files.get(url);
    if (source !== undefined) return { format: 'module', source, shortCircuit: true };
    return nextLoad(url, context);
  },
});

const compilations = new Map<Generate, Promise<void>>();
export async function fixtures<T extends AnyAbility = MongoAbility>(generate: Generate) {
  if (!compilations.has(generate)) compilations.set(generate, compileFixtures(generate));
  await compilations.get(generate);

  const Tree = (await import(fixtureURL('Tree', generate))).default as
    Component<TreeProps<T>, TreeExports<T>>;
  const Reader = (await import(fixtureURL('Reader', generate))).default as Component<{ id: string }>;
  return { Tree, Reader };
}

export function renderPageOnServer() {
  return execFileSync(process.execPath, ['--input-type=module', '-e', `
    import { render } from 'svelte/server';
    import { createMongoAbility } from '@casl/ability';
    import { fixtures } from ${JSON.stringify(import.meta.url)};
    const { Tree } = await fixtures('server');
    const ability = createMongoAbility([{ action: 'read', subject: 'Post' }]);
    process.stdout.write(render(Tree, { props: { ability } }).body);
  `], { cwd: new URL('..', import.meta.url), encoding: 'utf8' });
}

async function compileFixtures(generate: Generate) {
  for (const name of ['Provider', 'Reader', 'Tree']) {
    const filename = new URL(`./fixtures/${name}.svelte`, import.meta.url);
    const source = await readFile(filename, 'utf8');
    const { js, warnings } = compile(source, { filename: filename.pathname, generate });
    if (warnings.length) throw new Error(JSON.stringify(warnings));
    files.set(fixtureURL(name, generate), js.code.replaceAll('.svelte\'', '.mjs\''));
  }
}

function fixtureURL(name: string, generate: Generate) {
  return new URL(`./fixtures/${generate}/${name}.mjs`, import.meta.url).href;
}

type Generate = 'client' | 'server';

type TreeProps<T extends AnyAbility> = {
  ability: T;
  nested?: T;
  capture?: (name: string, adapter: ReactiveAbility<T>) => void;
};

export type TreeExports<T extends AnyAbility = MongoAbility> = {
  toggleReaders(input: { showFirst: boolean, showSecond: boolean }): void;
  check(action: string, subject: string, field?: string): void;
  replace(ability: T): void;
};
