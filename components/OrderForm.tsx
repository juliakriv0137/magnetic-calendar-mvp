"use client";

import { FormEvent, useMemo, useState } from "react";
import { CalendarDesign, Order } from "@/lib/types";
import { priceBySize } from "@/lib/defaults";

type Props = {
  design: CalendarDesign;
};

export function OrderForm({ design }: Props) {
  const [customerName, setCustomerName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");
  const [quantity, setQuantity] = useState(1);
  const [message, setMessage] = useState("");
  const [pdfLoading, setPdfLoading] = useState(false);

  const unitPrice = priceBySize[design.size] + (design.mode === "year" ? 15 : 0);
  const totalPrice = useMemo(() => unitPrice * quantity, [unitPrice, quantity]);

  async function downloadPdf() {
    const element = document.getElementById("calendar-preview");
    if (!element) return;

    setPdfLoading(true);

    try {
      const html2canvas = (await import("html2canvas")).default;
      const jsPDF = (await import("jspdf")).jsPDF;

      const canvas = await html2canvas(element, {
        scale: 3,
        backgroundColor: "#ffffff",
        useCORS: true
      });

      const imageData = canvas.toDataURL("image/png");

      const pdf = new jsPDF({
        orientation: "landscape",
        unit: "mm",
        format: design.size === "A4" ? "a4" : "a3"
      });

      const pageWidth = pdf.internal.pageSize.getWidth();
      const pageHeight = pdf.internal.pageSize.getHeight();
      const margin = 8;

      pdf.addImage(imageData, "PNG", margin, margin, pageWidth - margin * 2, pageHeight - margin * 2);
      pdf.save("custom-magnetic-calendar-preview.pdf");
    } finally {
      setPdfLoading(false);
    }
  }

  function submitOrder(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (customerName.trim().length < 2 || !email.includes("@") || address.trim().length < 5) {
      setMessage("Проверь имя, email и адрес.");
      return;
    }

    const order: Order = {
      id: crypto.randomUUID(),
      createdAt: new Date().toISOString(),
      customerName,
      email,
      phone,
      address,
      quantity,
      unitPrice,
      totalPrice,
      status: "new",
      design
    };

    const existing = JSON.parse(localStorage.getItem("calendar_orders_v2") || "[]") as Order[];
    localStorage.setItem("calendar_orders_v2", JSON.stringify([order, ...existing]));

    setMessage("Заказ сохранён. Открой /admin.");
    setCustomerName("");
    setEmail("");
    setPhone("");
    setAddress("");
    setQuantity(1);
  }

  return (
    <div className="rounded-[32px] border border-white/70 bg-white p-5 shadow-soft">
      <h2 className="text-2xl font-black">Тестовый заказ</h2>

      <div className="mt-4 rounded-2xl bg-orange-50 p-4">
        <div className="flex justify-between text-sm font-bold">
          <span>Цена за штуку</span>
          <span>€{unitPrice}</span>
        </div>
        <div className="mt-2 flex justify-between text-lg font-black">
          <span>Итого</span>
          <span>€{totalPrice}</span>
        </div>
      </div>

      <button
        type="button"
        onClick={downloadPdf}
        disabled={pdfLoading}
        className="mt-4 w-full rounded-2xl border border-slate-200 bg-white px-5 py-3 font-black disabled:opacity-50"
      >
        {pdfLoading ? "Генерирую PDF..." : "Скачать PDF"}
      </button>

      <form onSubmit={submitOrder} className="mt-4 space-y-3">
        <input
          value={customerName}
          onChange={(e) => setCustomerName(e.target.value)}
          placeholder="Имя клиента"
          className="w-full rounded-2xl border border-slate-200 px-4 py-3"
        />

        <input
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Email"
          className="w-full rounded-2xl border border-slate-200 px-4 py-3"
        />

        <input
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          placeholder="Телефон"
          className="w-full rounded-2xl border border-slate-200 px-4 py-3"
        />

        <input
          type="number"
          min={1}
          max={20}
          value={quantity}
          onChange={(e) => setQuantity(Math.max(1, Number(e.target.value)))}
          className="w-full rounded-2xl border border-slate-200 px-4 py-3"
        />

        <textarea
          value={address}
          onChange={(e) => setAddress(e.target.value)}
          placeholder="Адрес доставки"
          rows={3}
          className="w-full rounded-2xl border border-slate-200 px-4 py-3"
        />

        <button
          type="submit"
          className="w-full rounded-2xl bg-orange-600 px-5 py-4 font-black text-white"
        >
          Сохранить заказ
        </button>
      </form>

      {message && (
        <div className="mt-4 rounded-2xl bg-green-50 px-4 py-3 text-sm font-bold text-green-700">
          {message}
        </div>
      )}
    </div>
  );
}
