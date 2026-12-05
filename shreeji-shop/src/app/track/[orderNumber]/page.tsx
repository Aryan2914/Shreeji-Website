'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import {
  CheckCircle2,
  FileDown,
  Zap,
} from 'lucide-react';

interface OrderItem {
  sku_id: number;
  product_name: string;
  sku_code: string;
  variant_label: string;
  unit_price: number;
  quantity: number;
}

interface OrderRecord {
  order_number: string;
  invoice_number: string;
  status: string;
  created_at: string;
  items: OrderItem[];
  subtotal: number;
  cgst_amount: number;
  sgst_amount: number;
  delivery_charge: number;
  total_amount: number;
  delivery_method: string;
  customer_name: string;
  customer_phone: string;
  address: string;
  company_name?: string | null;
  gstin?: string | null;
  payment_method: string;
}

function escHtml(value: unknown): string {
  return String(value ?? '').replace(/[&<>"']/g, (ch) => {
    const map: Record<string, string> = {
      '&': '&amp;',
      '<': '&lt;',
      '>': '&gt;',
      '"': '&quot;',
      "'": '&#39;',
    };
    return map[ch] || ch;
  });
}

export default function OrderTrackingPage() {
  const params = useParams();
  const rawOrderNumber = String(params?.orderNumber ?? '');
  const orderNumber = rawOrderNumber.replace(/[^A-Za-z0-9_-]/g, '').slice(0, 32) || 'SI-ORDER';

  const [order, setOrder] = useState<OrderRecord | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!orderNumber) return;

    const saved = localStorage.getItem(`order_${orderNumber}`);
    if (saved) {
      try {
        setOrder(JSON.parse(saved) as OrderRecord);
        setLoading(false);
        return;
      } catch (e) {
        console.error(e);
      }
    }

    setOrder(null);
    setLoading(false);
  }, [orderNumber]);

  const handleDownloadEstimate = () => {
    if (!order) return;
    const printWindow = window.open('', '_blank', 'noopener,noreferrer');
    if (!printWindow) return;

    const rowsHtml = order.items
      .map(
        (item) => `
          <tr>
            <td><strong>${escHtml(item.product_name)}</strong><br/><small style="color:#666;">${escHtml(item.variant_label)} (${escHtml(item.sku_code)})</small></td>
            <td>${Number(item.quantity) || 1}</td>
            <td>₹${(Number(item.unit_price) / 1.18).toFixed(2)}</td>
            <td>18%</td>
            <td style="text-align:right;font-weight:bold;">₹${(Number(item.unit_price) * Number(item.quantity)).toFixed(2)}</td>
          </tr>`
      )
      .join('');

    printWindow.document.write(`
      <!DOCTYPE html>
      <html lang="en">
      <head>
        <meta charset="UTF-8" />
        <title>Proforma Estimate - ${escHtml(order.order_number)}</title>
        <style>
          body { font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif; padding: 40px; color: #111; max-width: 800px; margin: 0 auto; }
          .header { display: flex; justify-content: space-between; border-bottom: 2px solid #1248a8; padding-bottom: 15px; }
          .logo { font-size: 24px; font-weight: 900; color: #1248a8; }
          .badge { background: #ebf2fc; color: #1248a8; padding: 3px 8px; border-radius: 4px; font-size: 11px; font-weight: bold; }
          .meta-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 20px; margin-top: 25px; font-size: 13px; }
          table { width: 100%; border-collapse: collapse; margin-top: 25px; font-size: 12px; }
          th, td { border: 1px solid #e5e7eb; padding: 8px 12px; text-align: left; }
          th { background: #f9fafb; font-weight: bold; }
          .total-box { margin-top: 20px; margin-left: auto; width: 300px; font-size: 13px; }
          .total-box div { display: flex; justify-content: space-between; padding: 4px 0; }
          .total-box .grand { font-size: 16px; font-weight: bold; border-top: 1px solid #111; margin-top: 6px; padding-top: 6px; }
          .footer { margin-top: 40px; border-top: 1px solid #e5e7eb; padding-top: 15px; font-size: 11px; color: #6b7280; text-align: center; }
        </style>
      </head>
      <body>
        <div class="header">
          <div>
            <div class="logo">SHREEJI INFOTECH</div>
            <div style="font-size: 12px; color: #666; margin-top: 3px;">IT Hardware &amp; Enterprise Infrastructure</div>
            <div style="font-size: 11px; color: #666;">Sakar Complex, 5, Jawahar Chowk, Maninagar, Ahmedabad 380008, Gujarat</div>
            <div style="font-size: 11px; color: #666;">Phone: +91 93777 04344 · Email: sales@shreejiinfo.in</div>
          </div>
          <div style="text-align: right;">
            <div class="badge">PROFORMA ORDER ESTIMATE</div>
            <div style="font-size: 15px; font-weight: bold; margin-top: 8px;">${escHtml(order.order_number)}</div>
            <div style="font-size: 12px; color: #666;">Date: ${escHtml(new Date().toLocaleDateString('en-IN'))}</div>
          </div>
        </div>
        <div class="meta-grid">
          <div>
            <strong>Prepared For:</strong><br/>
            ${escHtml(order.customer_name)}<br/>
            ${order.company_name ? `<strong>${escHtml(order.company_name)}</strong><br/>` : ''}
            ${order.gstin ? `Buyer GSTIN: <strong>${escHtml(order.gstin)}</strong><br/>` : ''}
            ${escHtml(order.address)}<br/>
            Phone: ${escHtml(order.customer_phone)}
          </div>
          <div style="text-align: right;">
            <strong>Fulfillment Summary:</strong><br/>
            Dispatch: Ahmedabad Showroom<br/>
            Status: Pending Confirmation<br/>
            Payment: ${escHtml(order.payment_method)}
          </div>
        </div>
        <table>
          <thead>
            <tr>
              <th>Description of Goods</th>
              <th>Qty</th>
              <th>Est. Base Rate</th>
              <th>GST</th>
              <th style="text-align: right;">Est. Total</th>
            </tr>
          </thead>
          <tbody>${rowsHtml}</tbody>
        </table>
        <div class="total-box">
          <div><span>Estimated Taxable Subtotal:</span> <span>₹${Number(order.subtotal).toFixed(2)}</span></div>
          <div><span>Est. CGST (9%):</span> <span>+₹${Number(order.cgst_amount).toFixed(2)}</span></div>
          <div><span>Est. SGST (9% Gujarat):</span> <span>+₹${Number(order.sgst_amount).toFixed(2)}</span></div>
          <div><span>Delivery Estimate:</span> <span>${Number(order.delivery_charge) === 0 ? 'FREE' : '₹' + Number(order.delivery_charge).toFixed(2)}</span></div>
          <div class="grand"><span>Estimated Payable:</span> <span>₹${Number(order.total_amount).toFixed(2)}</span></div>
        </div>
        <div class="footer">
          This is a non-binding Proforma Order Estimate for order confirmation only — not a GST Tax Invoice.<br/>
          An official GST Tax Invoice with Shreeji Infotech’s registered Gujarat GSTIN is issued from TallyPrime upon confirmed payment &amp; dispatch.
        </div>
        <script>window.print();</script>
      </body>
      </html>
    `);
    printWindow.document.close();
  };

  if (loading) {
    return <div className="p-20 text-center text-xs text-[#9aa7bd]">Loading order details…</div>;
  }

  if (!order) {
    return (
      <div className="max-w-xl mx-auto px-4 py-20 text-center space-y-5">
        <h1 className="font-display text-2xl font-extrabold text-white">
          Order Reference Not Found on This Device
        </h1>
        <p className="text-xs text-[#9aa7bd] leading-relaxed">
          Reference <strong className="font-mono text-white">{orderNumber}</strong> was not found in this browser’s order history. For live dispatch status or your official TallyPrime GST invoice, contact our Maninagar desk at <strong className="text-white">+91 93777 04344</strong>.
        </p>
        <div className="flex flex-wrap justify-center gap-3">
          <a
            href={`https://wa.me/919377704344?text=${encodeURIComponent(`Hi Shreeji Infotech, please share status for order ${orderNumber}.`)}`}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-[#2563eb] hover:bg-[#1d4ed8] text-white font-semibold px-5 py-2.5 rounded-xl text-xs transition-colors"
          >
            Check Status on WhatsApp
          </a>
          <Link
            href="/"
            className="border border-white/15 hover:bg-white/10 text-white font-semibold px-5 py-2.5 rounded-xl text-xs transition-colors"
          >
            Return to Catalog
          </Link>
        </div>
      </div>
    );
  }

  const steps = [
    { key: 'placed', label: 'Request Logged', done: true },
    { key: 'verify', label: 'Stock Verification', done: false, active: true },
    { key: 'payment', label: 'Payment Link / UPI', done: false },
    { key: 'invoice', label: 'Tally GST Invoice', done: false },
    { key: 'dispatch', label: 'Dispatched', done: false },
  ];

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      <div className="rounded-3xl bg-gradient-to-r from-[#0e2a29] via-[#0c1d2b] to-[#0d1936] border border-[#2dd4bf]/30 text-white p-6 sm:p-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 shadow-xl">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <CheckCircle2 className="w-6 h-6 text-[#2dd4bf]" />
            <h1 className="font-display text-xl sm:text-2xl font-extrabold">
              Order Request Received
            </h1>
          </div>
          <p className="text-xs text-[#9aa7bd]">
            Order Reference: <strong className="font-mono text-white">{order.order_number}</strong>
          </p>
          <p className="text-xs text-[#9aa7bd]">
            Our Maninagar desk will confirm stock &amp; share your verified payment link shortly.
          </p>
        </div>

        <button
          type="button"
          onClick={handleDownloadEstimate}
          className="bg-[#2563eb] hover:bg-[#1d4ed8] text-white font-bold py-2.5 px-5 rounded-xl text-xs transition-colors flex items-center gap-2 shadow-lg shadow-[#2563eb]/30 shrink-0 cursor-pointer"
        >
          <FileDown className="w-4 h-4" />
          <span>Download Proforma Estimate</span>
        </button>
      </div>

      <div className="p-6 rounded-3xl border border-white/10 bg-[#0c111d] space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-[#2563eb]/20 border border-[#60a5fa]/30 text-[#60a5fa] flex items-center justify-center">
              <Zap className="w-5 h-5" />
            </div>
            <div>
              <h2 className="font-display text-sm font-bold text-white">
                Ahmedabad Showroom Fulfillment
              </h2>
              <p className="text-xs text-[#9aa7bd]">Mon–Sat 10:00–20:00 IST · Maninagar, Ahmedabad</p>
            </div>
          </div>
          <a
            href={`https://wa.me/919377704344?text=${encodeURIComponent(`Hi Shreeji Infotech, I submitted order request ${order.order_number} (Est. ₹${order.total_amount.toFixed(2)}). Please confirm.`)}`}
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs font-semibold text-[#2dd4bf] hover:underline"
          >
            Confirm Faster on WhatsApp →
          </a>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
          {steps.map((step, idx) => (
            <div key={step.key} className="relative text-center sm:text-left">
              <div
                className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold mx-auto sm:mx-0 mb-2 ${
                  step.done
                    ? 'bg-[#2dd4bf]/20 border border-[#2dd4bf] text-[#2dd4bf]'
                    : step.active
                    ? 'bg-[#2563eb] text-white ring-4 ring-[#2563eb]/30'
                    : 'bg-white/5 border border-white/10 text-[#6c7a93]'
                }`}
              >
                {step.done ? <CheckCircle2 className="w-4 h-4" /> : idx + 1}
              </div>
              <span className="block text-xs font-bold text-white">{step.label}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="p-6 rounded-3xl border border-white/10 bg-[#0c111d] space-y-4">
        <h3 className="font-display text-sm font-bold uppercase tracking-wider text-white">
          Itemized Estimate Snapshot
        </h3>

        <div className="divide-y divide-white/8 text-xs">
          {order.items.map((item, idx) => (
            <div key={idx} className="py-3 flex items-center justify-between gap-4">
              <div>
                <span className="font-bold text-white block">{item.product_name}</span>
                <span className="text-[#9aa7bd]">
                  {item.variant_label} ({item.sku_code}) × {item.quantity}
                </span>
              </div>
              <span className="font-mono font-bold text-white tabular-nums">
                ₹{(item.unit_price * item.quantity).toLocaleString('en-IN')}
              </span>
            </div>
          ))}
        </div>

        <div className="border-t border-white/10 pt-4 space-y-1.5 text-xs text-[#9aa7bd]">
          <div className="flex justify-between">
            <span>Estimated Subtotal (Excl. GST):</span>
            <span className="font-mono text-white">₹{order.subtotal.toFixed(2)}</span>
          </div>
          <div className="flex justify-between text-[#2dd4bf]">
            <span>Est. CGST (9%):</span>
            <span className="font-mono">+₹{order.cgst_amount.toFixed(2)}</span>
          </div>
          <div className="flex justify-between text-[#2dd4bf]">
            <span>Est. SGST (9% Gujarat):</span>
            <span className="font-mono">+₹{order.sgst_amount.toFixed(2)}</span>
          </div>
          <div className="flex justify-between font-bold text-sm text-white pt-2 border-t border-white/10">
            <span>Estimated Total (Pending Payment):</span>
            <span className="font-mono">₹{order.total_amount.toFixed(2)}</span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
        <div className="p-5 rounded-2xl border border-white/10 bg-[#0c111d] space-y-1">
          <span className="text-[#60a5fa] font-mono font-semibold uppercase tracking-wider block text-[10px]">
            Destination Address
          </span>
          <p className="font-bold text-white">{order.customer_name}</p>
          <p className="text-[#9aa7bd]">{order.address}</p>
          <p className="text-[#9aa7bd]">Phone: {order.customer_phone}</p>
        </div>

        <div className="p-5 rounded-2xl border border-white/10 bg-[#0c111d] space-y-1">
          <span className="text-[#60a5fa] font-mono font-semibold uppercase tracking-wider block text-[10px]">
            Tax Invoice Note
          </span>
          <p className="text-[#cbd5e1]">
            Ref: <strong className="font-mono text-white">{order.order_number}</strong>
          </p>
          {order.gstin && (
            <p className="text-[#2dd4bf] font-mono font-bold">Buyer GSTIN: {order.gstin}</p>
          )}
          <p className="text-[#9aa7bd]">Official GST Tax Invoice issued from TallyPrime upon dispatch.</p>
        </div>
      </div>

      <div className="text-center pt-2">
        <Link href="/" className="text-xs font-bold text-[#60a5fa] hover:text-white underline transition-colors">
          ← Return to Shreeji Infotech Catalog
        </Link>
      </div>
    </div>
  );
}
