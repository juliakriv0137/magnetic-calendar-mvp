"use client";

import { useEffect, useState } from "react";
import { Order } from "@/lib/types";

export default function AdminPage() {
  const [orders, setOrders] = useState<Order[]>([]);

  useEffect(() => {
    const stored = JSON.parse(localStorage.getItem("calendar_orders") || "[]") as Order[];
    setOrders(stored);
  }, []);

  function updateStatus(orderId: string, status: Order["status"]) {
    const nextOrders = orders.map((order) =>
      order.id === orderId ? { ...order, status } : order
    );

    setOrders(nextOrders);
    localStorage.setItem("calendar_orders", JSON.stringify(nextOrders));
  }

  function clearOrders() {
    localStorage.removeItem("calendar_orders");
    setOrders([]);
  }

  return (
    <main className="min-h-screen bg-slate-100 px-4 py-8">
      <section className="mx-auto max-w-6xl">
        <div className="flex flex-col justify-between gap-4 rounded-[32px] bg-slate-950 p-6 text-white md:flex-row md:items-center">
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-orange-300">Admin MVP</p>
            <h1 className="mt-2 text-4xl font-black">Заказы</h1>
          </div>
          <button
            onClick={clearOrders}
            className="rounded-2xl bg-white px-5 py-3 font-black text-slate-950"
          >
            Очистить localStorage
          </button>
        </div>

        <div className="mt-6 space-y-4">
          {orders.length === 0 && (
            <div className="rounded-[28px] bg-white p-6 text-slate-600 shadow-soft">
              Пока нет заказов. Создай тестовый заказ на главной странице.
            </div>
          )}

          {orders.map((order) => (
            <article key={order.id} className="rounded-[28px] bg-white p-6 shadow-soft">
              <div className="flex flex-col justify-between gap-4 md:flex-row md:items-start">
                <div>
                  <h2 className="text-2xl font-black">{order.customerName}</h2>
                  <p className="mt-1 text-sm text-slate-500">{order.email} · {order.phone || "no phone"}</p>
                  <p className="mt-2 text-sm font-semibold text-slate-700">{order.address}</p>
                  <p className="mt-3 text-sm">
                    Calendar: <strong>{order.design.familyName}</strong>, {order.design.month} {order.design.year}, {order.design.size}
                  </p>
                </div>

                <select
                  value={order.status}
                  onChange={(e) => updateStatus(order.id, e.target.value as Order["status"])}
                  className="rounded-2xl border border-slate-200 px-4 py-3 font-bold"
                >
                  <option value="new">new</option>
                  <option value="in_progress">in_progress</option>
                  <option value="printed">printed</option>
                  <option value="shipped">shipped</option>
                </select>
              </div>

              <details className="mt-4 rounded-2xl bg-slate-50 p-4">
                <summary className="cursor-pointer font-black">Design JSON</summary>
                <pre className="mt-4 overflow-auto text-xs">{JSON.stringify(order.design, null, 2)}</pre>
              </details>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}
