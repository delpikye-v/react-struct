## 🏗️ @delpi/react-struct-z

---

[![NPM](https://img.shields.io/npm/v/@delpi/react-struct-z.svg)](https://www.npmjs.com/package/@delpi/react-struct-z)
![Downloads](https://img.shields.io/npm/dt/@delpi/react-struct-z.svg)


[Live Demo](https://codesandbox.io/p/sandbox/c8l2pf)

---

## 🌟 Description

- @delpi/react-struct-z is a frontend runtime framework combining:
- React-style composable UI - module – controller – service – DI – lifecycle
- It provides a runtime orchestration layer for intents, effects, reactive stores, DI, and plugins, keeping business logic separate from UI.

> Think of it as: “Frontend behavior runtime, modular & testable.”

---

## ✨ When to Use

+ Business logic should not live inside UI components
+ UI only emits intents, does not orchestrate logic
+ Complex async flows or multiple side effects
+ Headless, testable without rendering React
+ Multi-module, multi-engine architecture
+ Following DDD, hexagonal, or layered frontend architecture

---

## 📦 Installation
```ts
npm install @delpi/react-struct-z
```

---

## 🧩 Mental Model
```bash
UI Layer (React)
 └─ emits intents
      ↓
AppRuntime (FE Struct Framework)
 ├─ DI Container
 ├─ IntentBus + Middleware
 ├─ EffectManager
 ├─ Store (Reactive Runtime)
 ├─ Module System
 └─ Plugin System
```

---

## 🚀 Basic Usage (Headless)

#### 1️⃣ Basic Headless Example
```ts
// counter.store.ts
import { Store } from "@delpi/react-struct-z"
export const counterStore = new Store({ value: 0 })

// counter.module.ts
export const CounterModule = {
  setup(app: any) {
    app.intent.on("counter/inc", () => {
      counterStore.set({ value: counterStore.get().value + 1 })
    })
  }
}

// app.ts
import { AppRuntime, loadRemotePlugin } from "@delpi/react-struct-z"
import { CounterModule } from "./counter.module"
export const app = new AppRuntime()
CounterModule.setup(app)

// Async + Remote Plugin (if needed)
// await loadRemotePlugin({
//   url: "https://cdn.myapp.com/remote-logger.js"
// }).then(plugin => app.use(plugin))

// Dispatch
app.intent.dispatch({ type: "counter/inc" })
console.log(counterStore.get().value) // 1
```

> ✅ Quick start, headless, testable, no DI.

----

#### 2️⃣ React Integration Example

```ts
// counter.store.ts
import { Store } from "@delpi/react-struct-z"
export const counterStore = new Store({ value: 0 })

// counter.service.ts
import { counterStore } from "./counter.store"
// Injectable is currently no-op
export class CounterService {
  constructor(private store = counterStore) {} // manual DI
  increment() {
    this.store.set({ value: this.store.get().value + 1 })
  }
}

// counter.module.ts
import { CounterService } from "./counter.service"
import { counterStore } from "./counter.store"

export const CounterModule = {
  name: "counter",
  setup(app: any) {
    // Resolve service manually from container
    const service = app.container.resolve(CounterService)

    // Namespaced intent
    app.intent.on("counter/inc", () => service.increment())
  }
}

// app.ts
import { AppRuntime } from "@delpi/react-struct-z"
import { CounterModule } from "./counter.module"

// Create runtime
export const app = new AppRuntime()

// Optionally register service in container
app.container.provide(CounterService, () => new CounterService())

// Setup module
CounterModule.setup(app)

// Headless dispatch
app.intent.dispatch({ type: "counter/inc" })
console.log("Counter value:", app.container.resolve(CounterService)["store"].get().value)

// CounterView.tsx
import React from "react"
import { useStore, useIntent } from "@delpi/react-struct-z"
import { counterStore } from "./counter.store"

export function CounterView() {
  const state = useStore(counterStore)
  const dispatch = useIntent("counter") // namespaced

  return (
    <button onClick={() => dispatch({ type: "counter/inc" })}>
      Count: {state.value}
    </button>
  )
}

// main.tsx
import React from "react"
import { createRoot } from "react-dom/client"
import { RuntimeProvider } from "@delpi/react-struct-z"
import { app } from "./app"
import { CounterView } from "./CounterView"

createRoot(document.getElementById("root")!).render(
  <RuntimeProvider runtime={app}>
    <CounterView />
  </RuntimeProvider>
)
```
> ✅ Full React integration, composable UI, runtime orchestration + store + intent.

---

## 🧪 Testing Example
```ts
import { AppRuntime, Store } from "@delpi/react-struct-z"

test("counter increments", () => {
  const app = new AppRuntime()
  const store = new Store({ value: 0 })

  app.intent.on("inc", () => store.set({ value: store.get().value + 1 }))

  app.intent.dispatch({ type: "inc" })
  app.intent.dispatch({ type: "inc" })

  expect(store.get().value).toBe(2)
})
```

---

## ⚙️ Key Features
| Feature / Capability         | FE Struct Framework         | Next.js                            | Remix                     | Gatsby                   |
| ---------------------------- | --------------------------  | ---------------------------------- | ------------------------  | ------------------------ |
| React-oriented               | ✅ Full React               | ✅ Full React                      | ✅ Full React             | ✅ Full React             |
| Intent / Action-based        | ✅ Scoped intents           | ❌                                 | ❌                        | ❌                        |
| Async flows built-in         | ✅ Built-in + effects       | ⚠️ Needs fetcher / hooks           | ⚠️ Needs fetcher / hooks  | ⚠️ Needs fetcher / hooks  |
| Side effects management      | ✅ First-class              | ⚠️ Via React hooks                 | ⚠️ Via React hooks        | ⚠️ Via React hooks        |
| Reactive Store               | ✅ Store + computed         | ❌ Only React state                | ❌ Only React state       | ❌ Only React state       |
| Module System / DI           | ✅ Modules + lifecycle + DI | ❌ Not supported                   | ❌ Not supported          | ❌ Not supported          |
| Computed / Derived state     | ✅ Sync + Async             | ❌ Only via useMemo / custom hooks | ❌                        | ❌                        |
| Scoped / Namespaced Intents  | ✅ Yes                      | ❌                                 | ❌                        | ❌                        |
| Headless / Testable          | ✅ Fully headless           | ⚠️ Needs mock SSR                  | ⚠️ Needs mock SSR         | ⚠️ Needs mock SSR         |
| Routing / Navigation         | ❌ Not supported            | ✅ Built-in                        | ✅ Built-in               | ✅ Built-in               |
| SSR / SSG                    | ❌ Not supported            | ✅ Built-in                        | ✅ Built-in               | ✅ Built-in               |
| Rendering Layer              | ❌ Not supported            | ✅ Full rendering                  | ✅ Full rendering         | ✅ Full rendering         |
| Build / Bundling             | ❌ Not included             | ✅ Built-in                        | ✅ Built-in               | ✅ Built-in               |

---

## 📜 License

MIT