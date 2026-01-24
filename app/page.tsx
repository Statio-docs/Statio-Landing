"use client";

import { useEffect, useState } from "react";

export default function Home() {
  const [isDark, setIsDark] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const whyStatioSection = document.getElementById("why-statio");
      if (whyStatioSection) {
        const rect = whyStatioSection.getBoundingClientRect();
        setIsDark(rect.top <= 100);
      }
    };

    window.addEventListener("scroll", handleScroll);
    handleScroll(); // 초기 상태 체크

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className="min-h-screen text-text-primary">
      <header
        className={`m-0 px-8 py-4 fixed flex justify-between z-20 w-full max-w-[90rem] rounded-[14px] left-1/2 -translate-x-1/2 top-6 transition-colors duration-300 ${
          isDark
            ? "bg-[#1C1917]/95 backdrop-blur-md"
            : "bg-bg-surface-raised/10 backdrop-blur-sm"
        }`}
      >
        <div className="flex gap-2 text-2xl font-semibold text-[#f8f6f5]">
          <img src="/Statio-Catus.svg" alt="Statio Logo" />
          <div>
            Statio<span className="text-[14px]">.docs</span>
          </div>
        </div>
        <div className="flex gap-6 text-[#F8F7F5]">
          <div className="flex gap-1.5 items-center font-medium text-base">
            <img className="w-5 h-5" src="/Docs.svg" alt="Statio Logo" />{" "}
            Documantation
          </div>
          <div className="flex gap-1.5 items-center font-medium text-base">
            <img className="w-5 h-5" src="/Github.svg" alt="Statio Logo" />{" "}
            Github
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative overflow-hidden h-screen bg-[url('/Statio-Landing-BG.jpg')] bg-position-[center_top_-5rem] bg-no-repeat">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_50.00%_50.00%_at_50.00%_50.00%,rgba(28,25,23,0.15)_0%,rgba(28,25,23,0.50)_100%)]"></div>

        <div className="relative z-10 flex items-center justify-center h-full px-6">
          <div className="max-w-fit">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-bg-brand-subtle/20 border border-bg-brand-subtle text-functional-primary text-sm font-medium mb-6">
              <span className="w-2 h-2 rounded-full bg-functional-primary animate-pulse-subtle"></span>
              DX Should Come First
            </div>

            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight mb-6 leading-[1.1] text-[#F8F7F5]">
              State Management Without Ceremony.
            </h1>

            <p className="text-xl text-[#F1EFE9] mb-10 leading-normal">
              Statio is an extremely lightweight, lightning-fast state
              management library for React.
              <br />
              Zero unnecessary re-renders. Full TypeScript support. Productive
              in 5 minutes.
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <a
                href="#get-started"
                className="inline-flex gap-1.5 items-center justify-center px-6 py-3 rounded-lg border border-[#F1EFE9] text-[#F1EFE9] font-semibold hover:bg-bg-mute hover:text-text-primary transition-colors"
              >
                Learn Statio
              </a>
            </div>
          </div>
        </div>

        {/* Decorative grid */}
        <div
          className="absolute inset-0 -z-10 opacity-[0.03] dark:opacity-[0.02]"
          style={{
            backgroundImage:
              "linear-gradient(to right, #000 1px, transparent 1px), linear-gradient(to bottom, #000 1px, transparent 1px)",
            backgroundSize: "4rem 4rem",
          }}
        ></div>
      </section>

      {/* Why Statio Section */}
      <section id="why-statio" className="py-24 md:py-32">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-center">
            Why Statio?
          </h2>
          <p className="text-lg text-text-body text-center mb-16 max-w-2xl mx-auto">
            Built for developers who value performance, simplicity, and type
            safety.
          </p>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Lightweight */}
            <div className="p-6 rounded-xl border border-stroke hover:border-stroke-strong transition-colors">
              <div className="text-4xl mb-4"></div>
              <h3 className="text-xl font-semibold mb-3">
                Extremely Lightweight
              </h3>
              <p className="text-text-body mb-4">
                Only{" "}
                <span className="font-mono font-semibold text-text-primary">
                  2.1kB
                </span>{" "}
                gzipped. That's 1/10 the size of Redux. Zero bloat, zero
                dependencies.
              </p>
              <div className="flex items-center gap-2 text-sm font-mono">
                <div className="flex-1 h-2 bg-blue-500 rounded"></div>
                <span className="text-text-secondary">Statio</span>
              </div>
              <div className="flex items-center gap-2 text-sm font-mono mt-2">
                <div
                  className="flex-1 h-2 bg-bg-mute rounded"
                  style={{ width: "100%" }}
                ></div>
                <span className="text-text-secondary">Redux</span>
              </div>
            </div>

            {/* Fast */}
            <div className="p-6 rounded-xl border border-stroke hover:border-stroke-strong transition-colors">
              <div className="text-4xl mb-4"></div>
              <h3 className="text-xl font-semibold mb-3">Lightning Fast</h3>
              <p className="text-text-body mb-4">
                Selective subscriptions eliminate unnecessary re-renders.
                Components only update when their specific state slice changes.
              </p>
              <div className="space-y-2 text-sm font-mono">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-green-500"></div>
                  <span className="text-text-body">Component A</span>
                  <span className="text-green-600 dark:text-emerald-700 ml-auto">
                    ✓ Updated
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-bg-mute"></div>
                  <span className="text-text-body">Component B</span>
                  <span className="text-text-secondary ml-auto">Skipped</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-bg-mute"></div>
                  <span className="text-text-body">Component C</span>
                  <span className="text-text-secondary ml-auto">Skipped</span>
                </div>
              </div>
            </div>

            {/* Intuitive */}
            <div className="p-6 rounded-xl border border-stroke hover:border-stroke-strong transition-colors">
              <div className="text-4xl mb-4"></div>
              <h3 className="text-xl font-semibold mb-3">Intuitive API</h3>
              <p className="text-text-body mb-4">
                Simple mental model. No boilerplate, no actions, no reducers.
                Just state and updates. Productive in under 5 minutes.
              </p>
              <pre className="text-xs font-mono bg-bg-surface-sunken p-3 rounded border border-stroke overflow-x-auto">
                <code>
                  <span className="text-violet-600">const</span>{" "}
                  <span className="text-stone-300">count</span> ={" "}
                  <span className="text-amber-600">useStore</span>
                  {"("}
                  <span className="text-amber-700">s</span> {"=>"}{" "}
                  <span className="text-amber-700">s</span>.count{")"}
                  {"\n"}
                  <span className="text-stone-300">store</span>.
                  <span className="text-amber-600">set</span>
                  {"({ "}
                  <span className="text-slate-400">count</span>:{" "}
                  <span className="text-stone-300">count</span> +{" "}
                  <span className="text-amber-700">1</span>
                  {" })"}
                </code>
              </pre>
            </div>

            {/* Middleware */}
            <div className="p-6 rounded-xl border border-stroke hover:border-stroke-strong transition-colors">
              <div className="text-4xl mb-4"></div>
              <h3 className="text-xl font-semibold mb-3">
                Powerful Middleware
              </h3>
              <p className="text-text-body mb-4">
                Highly extensible architecture. Add persistence, devtools,
                logging, or custom middleware. Scales from prototypes to
                production.
              </p>
              <div className="flex flex-col gap-2 text-sm">
                <div className="flex items-center gap-2 text-text-body">
                  <div className="w-2 h-2 rounded-full bg-blue-500"></div>
                  <span>Persist middleware</span>
                </div>
                <div className="flex items-center gap-2 text-text-body">
                  <div className="w-2 h-2 rounded-full bg-blue-500"></div>
                  <span>DevTools integration</span>
                </div>
                <div className="flex items-center gap-2 text-text-body">
                  <div className="w-2 h-2 rounded-full bg-blue-500"></div>
                  <span>Custom interceptors</span>
                </div>
              </div>
            </div>

            {/* TypeScript */}
            <div className="p-6 rounded-xl border border-stroke hover:border-stroke-strong transition-colors">
              <div className="text-4xl mb-4"></div>
              <h3 className="text-xl font-semibold mb-3">TypeScript First</h3>
              <p className="text-text-body mb-4">
                Built with TypeScript from the ground up. Full type inference,
                autocomplete, and compile-time safety out of the box.
              </p>
              <pre className="text-xs font-mono bg-bg-surface-sunken p-3 rounded border border-stroke overflow-x-auto">
                <code>
                  <span className="text-violet-600">type</span>{" "}
                  <span className="text-amber-600">State</span> = {"{ "}
                  <span className="text-slate-400">count</span>:{" "}
                  <span className="text-stone-400">number</span>
                  {" }"}
                  {"\n"}
                  <span className="text-slate-600">
                    // Full type inference ✓
                  </span>
                </code>
              </pre>
            </div>

            {/* Architecture */}
            <div className="p-6 rounded-xl border border-stroke hover:border-stroke-strong transition-colors">
              <div className="text-4xl mb-4"></div>
              <h3 className="text-xl font-semibold mb-3">Smart Architecture</h3>
              <p className="text-text-body mb-4">
                Subscription-based updates with automatic dependency tracking.
                No manual optimization needed.
              </p>
              <div className="text-sm space-y-1 font-mono text-text-body">
                <div>State → Selector → Component</div>
                <div className="text-text-disabled">└─ Auto-tracked deps</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Developer Experience Section */}
      <section
        id="get-started"
        className="py-24 md:py-32 bg-bg-surface-sunken border-b border-stroke"
      >
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-center">
            Developer Experience
          </h2>
          <p className="text-lg text-text-body text-center mb-16 max-w-2xl mx-auto">
            Clean API. Full type safety. Zero configuration.
          </p>

          <div className="flex flex-col lg:grid-cols-2 gap-8 max-w-6xl mx-auto">
            {/* Installation */}
            <div className="box-border">
              <h3 className="text-sm font-semibold text-text-secondary uppercase tracking-wide mb-4">
                Installation
              </h3>
              <pre className="bg-bg-surface p-6 rounded-xl border border-stroke overflow-x-auto flex-1">
                <code className="text-sm font-mono">
                  <span className="text-emerald-700">npm install</span>{" "}
                  <span className="text-slate-400">statio</span>
                </code>
              </pre>
            </div>

            {/* Create Store */}
            <div>
              <h3 className="text-sm font-semibold text-text-secondary uppercase tracking-wide mb-4">
                Global Store
              </h3>
              <pre className="bg-bg-surface p-6 rounded-xl border border-stroke overflow-x-auto">
                <code className="text-sm font-mono">
                  <span className="text-violet-600">const</span>{" "}
                  <span className="text-stone-300">store</span> ={" "}
                  <span className="text-amber-600">createStore</span>
                  {"({"}
                  {"\n"}
                  {"  "}
                  <span className="text-slate-400">count</span>:{" "}
                  <span className="text-amber-700">0</span>,{"\n"}
                  {"  "}
                  <span className="text-slate-400">user</span>:{" "}
                  <span className="text-amber-700">null</span>
                  {"\n"}
                  {"})"}
                  {"\n"}
                  {"\n"}
                  <span className="text-stone-300">store</span>.
                  <span className="text-amber-600">set</span>
                  {"({ "}
                  <span className="text-slate-400">notifications</span>:{" "}
                  <span className="text-stone-300">newNotifications</span>
                  {" })"}
                  {"\n"}
                  <span className="text-violet-600">const</span>{" "}
                  <span className="text-stone-300">currentUser</span> ={" "}
                  <span className="text-stone-300">store</span>.
                  <span className="text-amber-600">get</span>
                  {"("}
                  <span className="text-emerald-700">"currentUser"</span>
                  {")"}
                  {"\n\n"}
                  <span className="text-stone-300">store</span>.
                  <span className="text-amber-600">subscribe</span>
                  {"("}
                  <span className="text-emerald-700">"cartItems"</span>
                  {", ("}
                  <span className="text-amber-700">items</span>
                  {") => {"}
                  {"\n"}
                  {"  "}
                  <span className="text-stone-300">console</span>.
                  <span className="text-amber-600">log</span>
                  {"("}
                  <span className="text-emerald-700">{"`장바구니에 ${"}</span>
                  <span className="text-stone-300">items</span>.length
                  <span className="text-emerald-700">
                    {"}개 상품이 있습니다`"}
                  </span>
                  {")"}
                  {"\n"}
                  {"})"}
                </code>
              </pre>
            </div>

            {/* Use in Components */}
            <div className="lg:col-span-2">
              <h3 className="text-sm font-semibold text-text-secondary uppercase tracking-wide mb-4">
                Use in Components
              </h3>
              <pre className="bg-bg-surface p-6 rounded-xl border border-stroke overflow-x-auto">
                <code className="text-sm font-mono">
                  <span className="text-violet-600">const</span> [
                  <span className="text-stone-300">todos</span>,{" "}
                  <span className="text-stone-300">setTodos</span>
                  {"] = "}
                  <span className="text-amber-600">useStatio</span>
                  {"("}
                  <span className="text-emerald-700">"todoList"</span>
                  {", [])"}
                  {"\n"}
                  {"  "}
                  {"\n"}
                  {"  "}
                  <span className="text-violet-600">const</span>{" "}
                  <span className="text-amber-600">addTodo</span> = {"("}
                  <span className="text-amber-700">text</span>:{" "}
                  <span className="text-stone-400">string</span>
                  {") => {"}
                  {"\n"}
                  {"    "}
                  <span className="text-amber-600">setTodos</span>
                  {"([..."}
                  <span className="text-stone-300">todos</span>
                  {", { "}
                  <span className="text-slate-400">id</span>:{" "}
                  <span className="text-stone-300">Date</span>.
                  <span className="text-amber-600">now</span>
                  {"(), "}
                  <span className="text-slate-400">text</span>
                  {", "}
                  <span className="text-slate-400">done</span>:{" "}
                  <span className="text-amber-700">false</span>
                  {" }])"}
                  {"\n"}
                  {"  }"}
                  {"\n"}
                  {"  "}
                  {"\n"}
                  {"  "}
                  <span className="text-violet-600">return</span> {"("}
                  {"\n"}
                  {"    "}
                  <span className="text-emerald-700">{"<div>"}</span>
                  <span className="text-slate-600"></span>
                  {"\n"}
                  {"      {"}
                  <span className="text-stone-300">todos</span>.
                  <span className="text-amber-600">map</span>
                  {"("}
                  <span className="text-amber-700">todo</span>
                  {" => ("}
                  {"\n"}
                  {"        "}
                  <span className="text-emerald-700">{"<TodoItem"}</span>{" "}
                  <span className="text-slate-400">key</span>
                  {"={"}
                  <span className="text-amber-700">todo</span>.id
                  {"} "}
                  <span className="text-slate-400">todo</span>
                  {"={"}
                  <span className="text-amber-700">todo</span>
                  {"} "}
                  <span className="text-emerald-700">{"/>"}</span>
                  {"\n"}
                  {"      ))}"}
                  {"\n"}
                  {"      "}
                  <span className="text-emerald-700">{"<AddTodo"}</span>{" "}
                  <span className="text-slate-400">onAdd</span>
                  {"={"}
                  <span className="text-stone-300">addTodo</span>
                  {"} "}
                  <span className="text-emerald-700">{"/>"}</span>
                  {"\n"}
                  {"    "}
                  <span className="text-emerald-700">{"</div>"}</span>
                  {"\n"}
                  {"  )"}
                  {"\n"}
                  {"}"}
                </code>
              </pre>
            </div>

            {/* TypeScript Inference */}
            <div className="lg:col-span-2">
              <h3 className="text-sm font-semibold text-text-secondary uppercase tracking-wide mb-4">
                TypeScript Inference
              </h3>
              <pre className="bg-bg-surface p-6 rounded-xl border border-stroke overflow-x-auto">
                <code className="text-sm font-mono">
                  <span className="text-violet-600">function</span>{" "}
                  <span className="text-amber-600">TypeInference</span>
                  {"() {"}
                  {"\n"}
                  {"  "}
                  <span className="text-violet-600">const</span> [
                  <span className="text-stone-300">count</span>,{" "}
                  <span className="text-stone-300">setCount</span>
                  {"] = "}
                  <span className="text-amber-600">useStatio</span>
                  {"("}
                  <span className="text-emerald-700">"counter"</span>
                  {", "}
                  <span className="text-amber-700">0</span>
                  {")"}
                  {"\n"}
                  {"  "}
                  <span className="text-violet-600">const</span> [
                  <span className="text-stone-300">user</span>,{" "}
                  <span className="text-stone-300">setUser</span>
                  {"] = "}
                  <span className="text-amber-600">useStatio</span>
                  {"("}
                  <span className="text-emerald-700">"user"</span>
                  {", {"}
                  {"\n"}
                  {"    "}
                  <span className="text-slate-400">name</span>:{" "}
                  <span className="text-emerald-700">"Bob"</span>
                  {","}
                  {"\n"}
                  {"    "}
                  <span className="text-slate-400">age</span>:{" "}
                  <span className="text-amber-700">25</span>
                  {","}
                  {"\n"}
                  {"  })"}
                  {"\n\n"}
                  {"  "}
                  <span className="text-violet-600">return</span> {"("}
                  {"\n"}
                  {"    "}
                  <span className="text-emerald-700">{"<div>"}</span>
                  {"\n"}
                  {"      "}
                  <span className="text-emerald-700">{"<p>"}</span>
                  {"Count: {"}
                  <span className="text-stone-300">count</span>
                  {"}"}
                  <span className="text-emerald-700">{"</p>"}</span>
                  {"\n"}
                  {"      "}
                  <span className="text-emerald-700">{"<p>"}</span>
                  {"Name: {"}
                  <span className="text-stone-300">user</span>.name
                  {"}"}
                  <span className="text-emerald-700">{"</p>"}</span>
                  {"\n"}
                  {"    "}
                  <span className="text-emerald-700">{"</div>"}</span>
                  {"\n"}
                  {"  )"}
                  {"\n"}
                  {"}"}
                  {"\n\n"}
                  <span className="text-slate-600">
                    // count is automatically inferred as number type
                  </span>
                  {"\n"}
                  <span className="text-slate-600">
                    // user is automatically inferred as{" "}
                    {"{ name: string; age: number }"} type
                  </span>
                  {"\n"}
                  <span className="text-slate-600">
                    // Perfect type safety without explicit type definitions
                  </span>
                </code>
              </pre>
            </div>
          </div>
        </div>
      </section>

      {/* Performance Section */}
      <section className="py-24 md:py-32 border-b border-stroke">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-center">
            Performance & Architecture
          </h2>
          <p className="text-lg text-text-body text-center mb-16 max-w-2xl mx-auto">
            Designed to eliminate unnecessary re-renders through selective
            subscriptions.
          </p>

          <div className="max-w-4xl mx-auto">
            <div className="bg-bg-surface-sunken p-8 md:p-12 rounded-2xl border border-stroke">
              <h3 className="text-xl font-semibold mb-6">
                How Statio Avoids Unnecessary Re-renders
              </h3>

              <div className="space-y-8">
                <div>
                  <div className="flex items-start gap-4 mb-4">
                    <div className="shrink-0 w-8 h-8 rounded-full bg-blue-500 text-white flex items-center justify-center font-semibold text-sm">
                      1
                    </div>
                    <div>
                      <h4 className="font-semibold mb-2">
                        Selector-Based Subscriptions
                      </h4>
                      <p className="text-text-body text-sm">
                        Components subscribe only to the specific state slices
                        they need via selector functions.
                      </p>
                    </div>
                  </div>
                  <pre className="bg-bg-surface p-4 rounded-lg border border-stroke text-xs font-mono overflow-x-auto ml-12">
                    <code>
                      <span className="text-violet-600">const</span>{" "}
                      <span className="text-stone-300">count</span> ={" "}
                      <span className="text-amber-600">useStore</span>
                      {"("}
                      <span className="text-stone-300">store</span>,{" "}
                      <span className="text-amber-700">s</span> {"=>"}{" "}
                      <span className="text-amber-700">s</span>.count{")"}
                      {"  "}
                      <span className="text-slate-600">
                        // Only subscribes to count
                      </span>
                    </code>
                  </pre>
                </div>

                <div>
                  <div className="flex items-start gap-4 mb-4">
                    <div className="shrink-0 w-8 h-8 rounded-full bg-blue-500 text-white flex items-center justify-center font-semibold text-sm">
                      2
                    </div>
                    <div>
                      <h4 className="font-semibold mb-2">
                        Automatic Dependency Tracking
                      </h4>
                      <p className="text-text-body text-sm">
                        Statio tracks which state properties your selector
                        accesses and only triggers updates when those change.
                      </p>
                    </div>
                  </div>
                  <div className="ml-12 p-4 bg-bg-surface rounded-lg border border-stroke">
                    <div className="flex items-center gap-3 text-sm">
                      <div className="font-mono text-text-body">
                        State Update:
                      </div>
                      <code className="font-mono text-xs bg-bg-mute px-2 py-1 rounded">
                        {"{ user: newUser }"}
                      </code>
                    </div>
                    <div className="mt-3 space-y-2 text-sm">
                      <div className="flex items-center gap-2">
                        <span className="text-green-600 dark:text-emerald-700">
                          ✓
                        </span>
                        <span className="text-text-body">
                          Components using{" "}
                          <code className="font-mono text-xs">s.user</code>{" "}
                          re-render
                        </span>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="text-text-disabled">○</span>
                        <span className="text-text-body">
                          Components using{" "}
                          <code className="font-mono text-xs">s.count</code>{" "}
                          skip render
                        </span>
                      </div>
                    </div>
                  </div>
                </div>

                <div>
                  <div className="flex items-start gap-4 mb-4">
                    <div className="shrink-0 w-8 h-8 rounded-full bg-blue-500 text-white flex items-center justify-center font-semibold text-sm">
                      3
                    </div>
                    <div>
                      <h4 className="font-semibold mb-2">
                        Shallow Equality Checks
                      </h4>
                      <p className="text-text-body text-sm">
                        Selector results are compared using shallow equality. If
                        the result hasn't changed, no re-render occurs.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
              {/* Diagram Section */}
              <div className="mt-10 pt-8 border-t border-stroke">
                <h4 className="font-semibold mb-4">Architecture Diagram</h4>
                <div className="bg-bg-surface p-6 rounded-lg border border-stroke">
                  <div className="font-mono text-xs space-y-2 text-text-body">
                    <div className="flex items-center gap-2">
                      <div className="w-32 px-3 py-2 bg-blue-50 dark:bg-blue-950/30 border border-blue-200 dark:border-blue-800 rounded text-text-body text-center">
                        Store
                      </div>
                      <div className="flex-1 border-t-2 border-stroke"></div>
                    </div>
                    <div className="flex items-center gap-2 ml-8">
                      <div className="w-2 h-8 border-l-2 border-stroke"></div>
                    </div>
                    <div className="flex items-center gap-2 ml-8">
                      <div className="w-32 px-3 py-2 bg-bg-mute border border-stroke rounded text-center text-text-body">
                        Selector
                      </div>
                      <div className="text-text-disabled">→ Tracks deps</div>
                    </div>
                    <div className="flex items-center gap-2 ml-8">
                      <div className="w-2 h-8 border-l-2 border-stroke"></div>
                    </div>
                    <div className="flex items-center gap-2 ml-8">
                      <div className="w-32 px-3 py-2 bg-green-50 dark:bg-green-950/30 border border-green-200 dark:border-green-800 rounded text-text-body text-center">
                        Component
                      </div>
                      <div className="text-text-disabled">
                        → Renders only when needed
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 border-t border-stroke">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-6">
            <div className="flex items-center gap-2">
              <div className="text-2xl font-bold">Statio</div>
              <div className="text-sm text-text-secondary">v1.0.0</div>
            </div>

            <div className="flex items-center gap-8">
              <a
                href="https://github.com/statio/statio"
                className="text-text-body hover:text-text-primary transition-colors font-medium"
              >
                GitHub
              </a>
              <a
                href="/docs"
                className="text-text-body hover:text-text-primary transition-colors font-medium"
              >
                Documentation
              </a>
              <a
                href="/api"
                className="text-text-body hover:text-text-primary transition-colors font-medium"
              >
                API Reference
              </a>
            </div>
          </div>

          <div className="mt-8 pt-8 border-t border-stroke text-center text-sm text-text-secondary">
            Built for developers who value performance and simplicity.
          </div>
        </div>
      </footer>
    </div>
  );
}
