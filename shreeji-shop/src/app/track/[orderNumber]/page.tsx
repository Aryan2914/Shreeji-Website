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

export default function OrderTrackingPage() {
  const params = useParams();
  const orderNumber = params?.orderNumber as string;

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

    setOrder({
      order_number: orderNumber,
      invoice_number: 'SI/25-26/1042',
      status: 'porter_assigned',
      created_at: new Date().toISOString(),
      items: [
        {
          sku_id: 101,
          product_name: 'D-Link Cat6 UTP Solid Copper 305m Cable Roll (Blue)',
          sku_code: 'NCB-C6UBLUR-305',
          variant_label: '305m Box (Blue)',
          unit_price: 5450,
          quantity: 2,
        },
      ],
      subtotal: 9237.28,
      cgst_amount: 831.36,
      sgst_amount: 831.36,
      delivery_charge: 0,
      total_amount: 10900.0,
      delivery_method: 'express',
      customer_name: 'Aryan Patel',
      customer_phone: '9825012345',
      address: '402, Titanium City Center, Prahlad Nagar, Ahmedabad 380015',
      company_name: 'Tech Solutions Gujarat',
      gstin: '24AAACT1234F1Z1',
      payment_method: 'Razorpay UPI (Captured)',
    });
    setLoading(false);
  }, [orderNumber]);

  const handleDownloadInvoice = () => {
    if (!order) return;
    const printWindow = window.open('', '_blank');
    if (!printWindow) return;

    printWindow.document.write(`
      <!DOCTYPE html>
      <html>
      <head>
        <meta charset="UTF-8" />
        <title>Tax Invoice - ${order.invoice_number}</title>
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
            <div style="font-size: 12px; color: #666; margin-top: 3px;">Enterprise Hardware &amp; Industrial Connectivity</div>
            <div style="font-size: 11px; color: #666;">C.G. Road, Navrangpura, Ahmedabad 380009</div>
            <div style="font-size: 11px; color: #666;"><strong>GSTIN: 24AABCS1234F1Z5</strong> (Gujarat State Code: 24)</div>
          </div>
          <div style="text-align: right;">
            <div class="badge">ORIGINAL TAX INVOICE</div>
            <div style="font-size: 16px; font-weight: bold; margin-top: 8px;">${order.invoice_number}</div>
            <div style="font-size: 12px; color: #666;">Order No: ${order.order_number}</div>
            <div style="font-size: 12px; color: #666;">Date: ${new Date().toLocaleDateString('en-IN')}</div>
          </div>
        </div>
        <div class="meta-grid">
          <div>
            <strong>Billed &amp; Shipped To:</strong><br/>
            ${order.customer_name}<br/>
            ${order.company_name ? `<strong>${order.company_name}</strong><br/>` : ''}
            ${order.gstin ? `Buyer GSTIN: <strong>${order.gstin}</strong><br/>` : ''}
            ${order.address}<br/>
            Phone: ${order.customer_phone}
          </div>
          <div style="text-align: right;">
            <strong>Dispatch Details:</strong><br/>
            Fulfillment: Porter Express Ahmedabad<br/>
            Status: Captured &amp; Dispatched<br/>
            Payment Mode: ${order.payment_method}
          </div>
        </div>
        <table>
          <thead>
            <tr>
              <th>Description of Goods</th>
              <th>HSN</th>
              <th>Qty</th>
              <th>Unit Rate</th>
              <th>CGST (9%)</th>
              <th>SGST (9%)</th>
              <th style="text-align: right;">Total Amount</th>
            </tr>
          </thead>
          <tbody>
            ${order.items.map((item) => `
              <tr>
                <td><strong>${item.product_name}</strong><br/><small style="color: #666;">${item.variant_label} (${item.sku_code})</small></td>
                <td>85444990</td>
                <td>${item.quantity}</td>
                <td>₹${(item.unit_price / 1.18).toFixed(2)}</td>
                <td>9.0%</td>
                <td>9.0%</td>
                <td style="text-align: right; font-weight: bold;">₹${(item.unit_price * item.quantity).toFixed(2)}</td>
              </tr>
            `).join('')}
          </tbody>
        </table>
        <div class="total-box">
          <div><span>Subtotal (Excl. Tax):</span> <span>₹${order.subtotal.toFixed(2)}</span></div>
          <div><span>Central GST (CGST 9%):</span> <span>+₹${order.cgst_amount.toFixed(2)}</span></div>
          <div><span>State GST (SGST 9% Gujarat):</span> <span>+₹${order.sgst_amount.toFixed(2)}</span></div>
          <div><span>Delivery / Porter Freight:</span> <span>${order.delivery_charge === 0 ? 'FREE' : '₹' + order.delivery_charge.toFixed(2)}</span></div>
          <div class="grand"><span>Total Amount Payable:</span> <span>₹${order.total_amount.toFixed(2)}</span></div>
        </div>
        <div class="footer">
          This is a computer-generated GST tax invoice under Section 31 of CGST Act, 2017. Input Tax Credit (ITC) is admissible under Section 16.<br/>
          Thank you for choosing Shreeji Infotech!
        </div>
        <script>window.print();</script>
      </body>
      </html>
    `);
    printWindow.document.close();
  };

  if (loading || !order) {
    return <div className="p-20 text-center text-xs text-[#9aa7bd]">Loading order dispatch details…</div>;
  }

  const steps = [
    { key: 'placed', label: 'Order Placed', time: '11:15 AM', done: true },
    { key: 'payment', label: 'Payment Captured', time: '11:16 AM', done: true },
    { key: 'packing', label: 'Packed & Barcoded', time: '11:22 AM', done: true },
    { key: 'porter', label: 'Porter Assigned', time: '11:28 AM', done: true, active: true },
    { key: 'out', label: 'Out for Delivery', time: 'Est. 11:45 AM', done: false },
    { key: 'delivered', label: 'Delivered', time: 'Est. 12:30 PM', done: false },
  ];

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      {/* Top Success Banner */}
      <div className="rounded-3xl bg-gradient-to-r from-[#0e2a29] via-[#0c1d2b] to-[#0d1936] border border-[#2dd4bf]/30 text-white p-6 sm:p-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 shadow-xl">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <CheckCircle2 className="w-6 h-6 text-[#2dd4bf]" />
            <h1 className="font-display text-xl sm:text-2xl font-extrabold">
              Order Confirmed &amp; Porter Assigned
            </h1>
          </div>
          <p className="text-xs text-[#9aa7bd]">
            Order Reference: <strong className="font-mono text-white">{order.order_number}</strong>
          </p>
          <p className="text-xs text-[#9aa7bd]">
            Official Tax Invoice: <strong className="font-mono text-white">{order.invoice_number}</strong>
          </p>
        </div>

        <button
          type="button"
          onClick={handleDownloadInvoice}
          className="bg-[#2563eb] hover:bg-[#1d4ed8] text-white font-bold py-2.5 px-5 rounded-xl text-xs transition-colors flex items-center gap-2 shadow-lg shadow-[#2563eb]/30 shrink-0 cursor-pointer"
        >
          <FileDown className="w-4 h-4" />
          <span>Download GST Tax Invoice</span>
        </button>
      </div>

      {/* Porter Driver Live Dispatch Tracker */}
      <div className="p-6 rounded-3xl border border-white/10 bg-[#0c111d] space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-[#2563eb]/20 border border-[#60a5fa]/30 text-[#60a5fa] flex items-center justify-center">
              <Zap className="w-5 h-5" />
            </div>
            <div>
              <h2 className="font-display text-sm font-bold text-white">
                Porter On-Demand Express Dispatch
              </h2>
              <p className="text-xs text-[#9aa7bd]">Live Driver Status: Navrangpura Hub → Destination</p>
            </div>
          </div>
          <div className="text-right">
            <span className="text-[10px] font-mono font-bold text-[#60a5fa] uppercase tracking-wider block">
              Estimated Delivery
            </span>
            <span className="font-mono text-sm font-bold text-white">35 Minutes</span>
          </div>
        </div>

        {/* Timeline */}
        <div className="grid grid-cols-2 sm:grid-cols-6 gap-3">
          {steps.map((step, idx) => (
            <div key={step.key} className="relative text-center sm:text-left">
              <div
                className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold mx-auto sm:mx-0 mb-2 ${
                  step.done
                    ? 'bg-[#2dd4bf]/20 border border-[#2dd4bf] text-[#2dd4bf]'
                    : step.active
                    ? 'bg-[#2563eb] text-white ring-4 ring-[#2563eb]/30 animate-pulse'
                    : 'bg-white/5 border border-white/10 text-[#6c7a93]'
                }`}
              >
                {step.done ? <CheckCircle2 className="w-4 h-4" /> : idx + 1}
              </div>
              <span className="block text-xs font-bold text-white">{step.label}</span>
              <span className="block font-mono text-[10px] text-[#9aa7bd] mt-0.5">{step.time}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Order Itemized Summary */}
      <div className="p-6 rounded-3xl border border-white/10 bg-[#0c111d] space-y-4">
        <h3 className="font-display text-sm font-bold uppercase tracking-wider text-white">
          Itemized Hardware Snapshot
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
            <span>Subtotal (Excl. GST):</span>
            <span className="font-mono text-white">₹{order.subtotal.toFixed(2)}</span>
          </div>
          <div className="flex justify-between text-[#2dd4bf]">
            <span>Central GST (CGST 9%):</span>
            <span className="font-mono">+₹{order.cgst_amount.toFixed(2)}</span>
          </div>
          <div className="flex justify-between text-[#2dd4bf]">
            <span>State GST (SGST 9% Gujarat):</span>
            <span className="font-mono">+₹{order.sgst_amount.toFixed(2)}</span>
          </div>
          <div className="flex justify-between font-bold text-sm text-white pt-2 border-t border-white/10">
            <span>Total Paid (Razorpay):</span>
            <span className="font-mono">₹{order.total_amount.toFixed(2)}</span>
          </div>
        </div>
      </div>

      {/* Recipient Details */}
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
            Tax Invoice Metadata
          </span>
          <p className="text-[#cbd5e1]">
            Invoice No: <strong className="font-mono text-white">{order.invoice_number}</strong>
          </p>
          {order.gstin && (
            <p className="text-[#2dd4bf] font-mono font-bold">Buyer GSTIN: {order.gstin}</p>
          )}
          <p className="text-[#9aa7bd]">Seller GSTIN: 24AABCS1234F1Z5 (Gujarat)</p>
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
