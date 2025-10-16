import * as React from "react";
import { clsx } from "clsx";

const link = "px-3 py-2 rounded-xl text-sm hover:bg-gray-100";
const active = "bg-gray-900 text-white hover:bg-gray-900";

export function Header({ path = "/" }: { path?: string }) {
  const is = (p: string) => path === p;
  return (
    <header className="border-b bg-white">
      <div className="mx-auto max-w-6xl px-4 py-3 flex items-center gap-3">
        <a href="/" className="font-semibold text-base">
          BOM/Inventory
        </a>
        <nav className="ml-auto flex gap-2">
          <a
            href="/inventory"
            className={clsx(link, is("/inventory") && active)}
          >
            Inventory
          </a>
          <a href="/build" className={clsx(link, is("/build") && active)}>
            Build
          </a>
          <a href="/products" className={clsx(link, is("/products") && active)}>
            Products
          </a>
          <a href="/bom" className={clsx(link, is("/bom") && active)}>
            BOM Editor
          </a>
        </nav>
      </div>
    </header>
  );
}
