import type { TestContext } from 'node:test';
import { act, createElement } from 'react';
import { createRoot } from 'react-dom/client';

export function memoryStorage(): Storage {
  const data = new Map<string, string>();
  return {
    get length() { return data.size; },
    key: (index) => Array.from(data.keys())[index] ?? null,
    getItem: (key) => data.get(key) ?? null,
    setItem: (key, value) => { data.set(key, value); },
    removeItem: (key) => { data.delete(key); },
    clear: () => data.clear(),
  };
}

// Mount real React hooks with a null render tree. No DOM element APIs or
// network connections are needed to test effects, rerenders and cleanup.
export function hookHarness<Props extends object, Result>(
  t: TestContext,
  useSubject: (props: Props) => Result,
  storage = memoryStorage()
) {
  const online = { onLine: true };
  const win = Object.assign(new EventTarget(), {
    HTMLIFrameElement: class {},
    HTMLElement: class {},
    setTimeout, clearTimeout,
    localStorage: storage,
  });
  const doc = Object.assign(new EventTarget(), {
    nodeType: 9, defaultView: win, activeElement: null, body: null, visibilityState: 'visible',
  });
  Object.assign(win, { document: doc });
  const container = Object.assign(new EventTarget(), {
    nodeType: 1, ownerDocument: doc, tagName: 'DIV', nodeName: 'DIV',
    namespaceURI: 'http://www.w3.org/1999/xhtml',
  });
  const previous = new Map<string, PropertyDescriptor | undefined>();
  const globals = { window: win, document: doc, navigator: online, IS_REACT_ACT_ENVIRONMENT: true };
  for (const [key, value] of Object.entries(globals)) {
    previous.set(key, Object.getOwnPropertyDescriptor(globalThis, key));
    Object.defineProperty(globalThis, key, { value, configurable: true });
  }
  let unmount = () => {};
  t.after(async () => {
    try {
      await act(async () => unmount());
    } finally {
      for (const [key, descriptor] of previous) {
        if (descriptor) Object.defineProperty(globalThis, key, descriptor);
        else Reflect.deleteProperty(globalThis, key);
      }
    }
  });
  const root = createRoot(container as unknown as HTMLElement);
  unmount = () => root.unmount();
  let result: Result;
  function Probe({ input }: { input: Props }) {
    result = useSubject(input);
    return null;
  }
  return {
    get current() { return result; },
    storage, win, doc, online,
    async render(input: Props) {
      await act(async () => root.render(createElement(Probe, { input })));
    },
    async update(callback: () => void | Promise<void>) {
      await act(callback);
    },
  };
}
