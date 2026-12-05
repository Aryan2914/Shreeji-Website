import React from 'react';
import { Metadata } from 'next';
import Link from 'next/link';
import { getTallySnapshot } from '@/lib/tally-inventory';
import { LiveTallyCatalog } from '@/components/LiveTallyCatalog';

export const revalidate = 60;

export const metadata: Metadata = {
  title: 'Ready-to-Ship Hardware Catalog — Shreeji Infotech Ahmedabad',
  description:
    'Browse genuine sealed-box IT hardware available at Shreeji Infotech’s Ahmedabad showroom with same-day dispatch and 18% GST invoicing.',
};

export default async function LiveStockPage() {
  const snapshot = await getTallySnapshot();

  if (!snapshot || snapshot.items.length === 0) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-24 text-center space-y-4">
        <span className="inline-block font-mono text-xs text-[#60a5fa] bg-[#2563eb]/15 border border-[#60a5fa]/30 px-3 py-1 rounded-md">
          LIVE SHOWROOM FEED
        </span>
        <h1 className="font-display text-3xl font-extrabold text-white">
          Waiting for First Showroom Sync
        </h1>
        <p className="text-sm text-[#9aa7bd]">
          Run <code className="font-mono text-white">3-sync-now.bat</code> on the office TallyPrime PC to publish live stock groups here.
        </p>
        <Link
          href="/"
          className="inline-flex items-center gap-2 bg-[#2563eb] hover:bg-[#1d4ed8] text-white font-semibold px-5 py-2.5 rounded-xl text-xs transition-colors"
        >
          Back to Featured Catalog
        </Link>
      </div>
    );
  }

  return (
    <div className="bg-[#060911] pb-20">
      <LiveTallyCatalog items={snapshot.items} syncedAt={snapshot.synced_at} />
    </div>
  );
}
