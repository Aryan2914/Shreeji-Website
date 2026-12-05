'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import {
  CheckCircle2,
  Clock,
  Package,
  Truck,
  FileDown,
  Printer,
  ShieldCheck,
  Building2,
  Zap,
  MapPin,
} from 'lucide-react';

export default function OrderTrackingPage() {
  const params = useParams();
  const orderNumber = params?.orderNumber as string;

  const [order, setOrder] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!orderNumber) return;

    // Check localStorage first
    const saved = localStorage.getItem(`order_${orderNumber}`);
    if (saved) {
      try {
        setOrder(JSON.parse(saved));
        setLoading(false);
        return;
      } catch (e) {
        console.error(e);
      }
    }

    // Default mock order if visiting directly
    setOrder({
      order_number: orderNumber,
      invoice_number: `SI/24-25/1042`,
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
    // Generate an authentic printable GST invoice window
    const printWindow = window.open('', '_blank');
    if (!printWindow) return;

    printWindow.document.write(`
      <!DOCTYPE html>
      <html>
      <head>
        <title>Tax Invoice - ${order.invoice_number}</title>
        <style>
          body { font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif; padding: 40px; color: #111; max-width: 800px; margin: 0 auto; }
          .header { display: flex; justify-content: space-between; border-bottom: 2px solid #ea580c; padding-bottom: 15px; }
          .logo { font-size: 24px; font-weight: 900; color: #ea580c; }
          .badge { background: #fef3c7; color: #92400e; padding: 3px 8px; border-radius: 4px; font-size: 11px; font-weight: bold; }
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
            <div style="font-size: 12px; color: #666; margin-top: 3px;">Enterprise Hardware & Industrial Connectivity</div>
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
            <strong>Billed & Shipped To:</strong><br/>
            ${order.customer_name}<br/>
            ${order.company_name ? `<strong>${order.company_name}</strong><br/>` : ''}
            ${order.gstin ? `Buyer GSTIN: <strong>${order.gstin}</strong><br/>` : ''}
            ${order.address}<br/>
            Phone: ${order.customer_phone}
          </div>
          <div style="text-align: right;">
            <strong>Dispatch Details:</strong><br/>
            Fulfillment: Porter Express Ahmedabad<br/>
            Status: Captured & Dispatched<br/>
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
            ${order.items.map((item: any) => `
              <tr>
                <td><strong>${item.product_name}</strong><br/><small style="color: #666;">${item.variant_label} (${item.sku_code})</small></td>
                <td>85444990</td>
                <td>${item.quantity}</td>
                <td>â‚¹${(item.unit_price / 1.18).toFixed(2)}</td>
                <td>9.0%</td>
                <td>9.0%</td>
                <td style="text-align: right; font-weight: bold;">â‚¹${(item.unit_price * item.quantity).toFixed(2)}</td>
              </tr>
            `).join('')}
          </tbody>
        </table>

        <div class="total-box">
          <div><span>Subtotal (Excl. Tax):</span> <span>â‚¹${order.subtotal.toFixed(2)}</span></div>
          <div><span>Central GST (CGST 9%):</span> <span>+â‚¹${order.cgst_amount.toFixed(2)}</span></div>
          <div><span>State GST (SGST 9% Gujarat):</span> <span>+â‚¹${order.sgst_amount.toFixed(2)}</span></div>
          <div><span>Delivery / Porter Freight:</span> <span>${order.delivery_charge === 0 ? 'FREE' : 'â‚¹' + order.delivery_charge.toFixed(2)}</span></div>
          <div class="grand"><span>Total Amount Payable:</span> <span>â‚¹${order.total_amount.toFixed(2)}</span></div>
        </div>

        <div class="footer">
          This is a computer-generated GST tax invoice under Section 31 of CGST Act, 2017. Input Tax Credit (ITC) is strictly admissible under Section 16.<br/>
          Thank you for choosing Shreeji Infotech!
        </div>
        <script>
          window.print();
        </script>
      </body>
      </html>
    `);
    printWindow.document.close();
  };

  if (loading) {
    return <div className="p-20 text-center text-xs text-zinc-500">Loading order dispatch details...</div>;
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
      <div className="rounded-3xl bg-gradient-to-r from-emerald-600 to-teal-700 text-white p-6 sm:p-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 shadow-xl">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <CheckCircle2 className="w-6 h-6 text-emerald-200" />
            <h1 className="text-xl sm:text-2xl font-black">Order Confirmed & Porter Assigned!</h1>
          </div>
          <p className="text-xs text-emerald-100">
            Order Reference: <strong className="font-mono text-white">{order.order_number}</strong>
          </p>
          <p className="text-xs text-emerald-100">
            Official Tax Invoice: <strong className="font-mono text-white">{order.invoice_number}</strong>
          </p>
        </div>

        <button
          onClick={handleDownloadInvoice}
          className="bg-white hover:bg-emerald-50 text-emerald-900 font-bold py-2.5 px-5 rounded-xl text-xs transition-colors flex items-center gap-2 shadow-sm shrink-0"
        >
          <FileDown className="w-4 h-4 text-emerald-700" />
          <span>Download GST Tax Invoice</span>
        </button>
      </div>

      {/* Porter Driver Live Dispatch Tracker */}
      <div className="p-6 rounded-3xl border border-zinc-200  bg-white  shadow-xs space-y-6">
        <div className="flex items-center justify-between border-b border-zinc-100  pb-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-[#ebf2fc] dark:bg-orange-950/60 text-[#1248a8] flex items-center justify-center font-bold">
              <Zap className="w-5 h-5 fill-orange-600" />
            </div>
            <div>
              <h2 className="text-sm font-bold text-zinc-900 ">
                Porter On-Demand Express Dispatch
              </h2>
              <p className="text-xs text-zinc-500">Live Driver Status: Navrangpura Hub â†’ Destination</p>
            </div>
          </div>
          <div className="text-right">
            <span className="text-[10px] font-bold text-[#1248a8] uppercase tracking-wider block">Estimated Delivery</span>
            <span className="text-sm font-black text-zinc-900 ">35 Minutes</span>
          </div>
        </div>

        {/* Timeline */}
        <div className="grid grid-cols-2 sm:grid-cols-6 gap-2">
          {steps.map((step, idx) => (
            <div key={step.key} className="relative text-center sm:text-left">
              <div
                className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold mx-auto sm:mx-0 mb-2 ${
                  step.done
                    ? 'bg-emerald-600 text-white'
                    : step.active
                    ? 'bg-[#1248a8] text-white ring-4 ring-orange-100 dark:ring-orange-950 animate-pulse'
                    : 'bg-zinc-100  text-zinc-400'
                }`}
              >
                {step.done ? <CheckCircle2 className="w-4 h-4" /> : idx + 1}
              </div>
              <span className="block text-xs font-bold text-zinc-900 ">{step.label}</span>
              <span className="block text-[10px] text-zinc-400 mt-0.5">{step.time}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Order Itemized Summary & B2B Tax Breakdown */}
      <div className="p-6 rounded-3xl border border-zinc-200  bg-white  shadow-xs space-y-4">
        <h3 className="text-sm font-bold uppercase tracking-wider text-zinc-900 ">
          Itemized Hardware Snapshot
        </h3>

        <div className="divide-y divide-zinc-100 dark:divide-zinc-800 text-xs">
          {order.items.map((item: any, idx: number) => (
            <div key={idx} className="py-3 flex items-center justify-between">
              <div>
                <span className="font-bold text-zinc-900  block">{item.product_name}</span>
                <span className="text-zinc-500">{item.variant_label} ({item.sku_code}) Ã— {item.quantity}</span>
              </div>
              <span className="font-mono font-bold text-zinc-900 ">
                â‚¹{(item.unit_price * item.quantity).toLocaleString('en-IN')}
              </span>
            </div>
          ))}
        </div>

        <div className="border-t border-zinc-200  pt-4 space-y-1.5 text-xs text-zinc-600 ">
          <div className="flex justify-between">
            <span>Subtotal (Excl. GST):</span>
            <span className="font-mono text-zinc-900 ">â‚¹{order.subtotal.toFixed(2)}</span>
          </div>
          <div className="flex justify-between text-emerald-600">
            <span>Central GST (CGST 9%):</span>
            <span className="font-mono">+â‚¹{order.cgst_amount.toFixed(2)}</span>
          </div>
          <div className="flex justify-between text-emerald-600">
            <span>State GST (SGST 9% Gujarat):</span>
            <span className="font-mono">+â‚¹{order.sgst_amount.toFixed(2)}</span>
          </div>
          <div className="flex justify-between font-bold text-sm text-zinc-900  pt-2 border-t">
            <span>Total Paid (Razorpay):</span>
            <span className="font-mono">â‚¹{order.total_amount.toFixed(2)}</span>
          </div>
        </div>
      </div>

      {/* Recipient Details */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
        <div className="p-5 rounded-2xl border border-zinc-200  bg-white  space-y-1">
          <span className="text-zinc-400 font-semibold uppercase tracking-wider block text-[10px]">
            Destination Address
          </span>
          <p className="font-bold text-zinc-900 ">{order.customer_name}</p>
          <p className="text-zinc-600 ">{order.address}</p>
          <p className="text-zinc-600 ">Phone: {order.customer_phone}</p>
        </div>

        <div className="p-5 rounded-2xl border border-zinc-200  bg-white  space-y-1">
          <span className="text-zinc-400 font-semibold uppercase tracking-wider block text-[10px]">
            Tax Invoice Metadata
          </span>
          <p className="text-zinc-600 ">Invoice No: <strong className="font-mono">{order.invoice_number}</strong></p>
          {order.gstin && (
            <p className="text-emerald-600 font-mono font-bold">Buyer GSTIN: {order.gstin}</p>
          )}
          <p className="text-zinc-500">Seller GSTIN: 24AABCS1234F1Z5 (Gujarat)</p>
        </div>
      </div>

      <div className="text-center pt-4">
        <Link
          href="/"
          className="text-xs font-bold text-[#1248a8] hover:text-orange-700 underline"
        >
          â† Return to Shreeji Infotech Catalog
        </Link>
      </div>
    </div>
  );
}
