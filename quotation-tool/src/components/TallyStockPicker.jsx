import { useMemo, useState } from 'react';
import { FiX, FiSearch, FiRefreshCw, FiPlus, FiCheck, FiPackage } from 'react-icons/fi';
import { formatCurrency } from '../data';

function TallyStockPicker({
  items,
  syncedAt,
  loading,
  onRefresh,
  onAddItem,
  onClose,
}) {
  const [query, setQuery] = useState('');
  const [selectedGroup, setSelectedGroup] = useState('ALL');
  const [addedSkus, setAddedSkus] = useState({});

  const groups = useMemo(() => {
    const counts = new Map();
    for (const item of items) {
      counts.set(item.group, (counts.get(item.group) || 0) + 1);
    }
    return Array.from(counts.entries())
      .sort((a, b) => b[1] - a[1])
      .map(([name, count]) => ({ name, count }));
  }, [items]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return items.filter((item) => {
      if (selectedGroup !== 'ALL' && item.group !== selectedGroup) return false;
      if (!q) return true;
      return (
        item.tally_name.toLowerCase().includes(q) ||
        item.sku.toLowerCase().includes(q) ||
        item.group.toLowerCase().includes(q)
      );
    });
  }, [items, selectedGroup, query]);

  const handlePick = (item) => {
    onAddItem(item);
    setAddedSkus((prev) => ({
      ...prev,
      [item.sku]: (prev[item.sku] || 0) + 1,
    }));
  };

  const formattedTime = syncedAt
    ? new Date(syncedAt).toLocaleString('en-IN', {
        timeZone: 'Asia/Kolkata',
        day: '2-digit',
        month: 'short',
        hour: '2-digit',
        minute: '2-digit',
      })
    : null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-surface-900/60 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label="Pick items from live TallyPrime stock"
    >
      <div className="bg-white rounded-2xl border border-surface-200 shadow-2xl w-full max-w-4xl max-h-[86vh] flex flex-col overflow-hidden">
        {/* Header */}
        <div className="px-6 py-4 border-b border-surface-200 bg-surface-50 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-9 h-9 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-700 flex items-center justify-center shrink-0">
              <FiPackage className="text-lg" />
            </div>
            <div className="min-w-0">
              <h3 className="text-base font-bold text-surface-900 truncate">
                Live TallyPrime Warehouse Stock ({items.length} Items)
              </h3>
              <p className="text-xs text-surface-500">
                Read-only showroom inventory · Zero cost prices
                {formattedTime ? ` · Synced ${formattedTime}` : ''}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={onRefresh}
              disabled={loading}
              className="btn-secondary text-xs py-1.5 px-3"
              title="Refresh latest Tally stock"
            >
              <FiRefreshCw className={loading ? 'animate-spin' : ''} />
              <span>{loading ? 'Refreshing…' : 'Refresh'}</span>
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close Tally stock picker"
              className="p-2 rounded-lg text-surface-500 hover:text-surface-900 hover:bg-surface-200 transition-colors cursor-pointer"
            >
              <FiX className="text-lg" />
            </button>
          </div>
        </div>

        {/* Search & Group Pills */}
        <div className="px-6 py-4 border-b border-surface-200 space-y-3 bg-white">
          <div className="relative">
            <FiSearch className="absolute left-3.5 top-1/2 -translate-y-1/2 text-surface-400 pointer-events-none" />
            <input
              type="search"
              autoFocus
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search live Tally stock (e.g. DDR5, Acer, 512 GB SSD, Cat6, Printer)…"
              style={{ paddingLeft: '2.5rem' }}
              className="input-field text-sm"
            />
          </div>

          <div className="flex items-center gap-1.5 overflow-x-auto pb-1">
            <button
              type="button"
              onClick={() => setSelectedGroup('ALL')}
              className={`shrink-0 px-3 py-1.5 rounded-lg text-xs font-semibold border transition-colors cursor-pointer ${
                selectedGroup === 'ALL'
                  ? 'bg-primary-600 text-white border-primary-600'
                  : 'bg-surface-50 text-surface-600 border-surface-200 hover:bg-surface-100'
              }`}
            >
              All ({items.length})
            </button>
            {groups.map((grp) => (
              <button
                key={grp.name}
                type="button"
                onClick={() => setSelectedGroup(grp.name)}
                className={`shrink-0 px-3 py-1.5 rounded-lg text-xs font-semibold border transition-colors cursor-pointer ${
                  selectedGroup === grp.name
                    ? 'bg-primary-600 text-white border-primary-600'
                    : 'bg-surface-50 text-surface-600 border-surface-200 hover:bg-surface-100'
                }`}
              >
                {grp.name} ({grp.count})
              </button>
            ))}
          </div>
        </div>

        {/* Results Table */}
        <div className="flex-1 overflow-y-auto divide-y divide-surface-100">
          {filtered.length === 0 ? (
            <div className="py-16 text-center text-sm text-surface-500">
              {items.length === 0
                ? 'No live Tally items loaded yet. Click Refresh or check your Tally sync.'
                : `No stock items matched "${query}".`}
            </div>
          ) : (
            filtered.map((item) => {
              const countAdded = addedSkus[item.sku] || 0;
              const lowStock = item.stock_level === 'low';
              return (
                <div
                  key={`${item.sku}-${item.tally_name}`}
                  className="px-6 py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 hover:bg-surface-50 transition-colors"
                >
                  <div className="min-w-0 space-y-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="text-[11px] font-semibold px-2 py-0.5 rounded bg-primary-50 text-primary-700 border border-primary-200/70">
                        {item.group}
                      </span>
                      <span
                        className={`text-[11px] font-mono font-semibold px-2 py-0.5 rounded border ${
                          lowStock
                            ? 'bg-amber-50 text-amber-700 border-amber-200'
                            : 'bg-emerald-50 text-emerald-700 border-emerald-200'
                        }`}
                      >
                        {lowStock ? 'Low Stock (Verify Qty)' : 'In Stock'}
                      </span>
                      {item.gst_rate && (
                        <span className="text-[11px] font-mono text-surface-500">
                          {item.gst_rate}% GST
                        </span>
                      )}
                    </div>
                    <p className="text-sm font-semibold text-surface-900 truncate">
                      {item.tally_name}
                    </p>
                    <p className="text-[11px] font-mono text-surface-400">
                      SKU: {item.sku}
                      {item.selling_price
                        ? ` · Selling Rate: ${formatCurrency(item.selling_price)}`
                        : ' · Enter custom selling rate in quote'}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => handlePick(item)}
                    className={`shrink-0 inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                      countAdded > 0
                        ? 'bg-emerald-600 hover:bg-emerald-700 text-white'
                        : 'bg-primary-600 hover:bg-primary-700 text-white'
                    }`}
                  >
                    {countAdded > 0 ? (
                      <>
                        <FiCheck /> Added ({countAdded})
                      </>
                    ) : (
                      <>
                        <FiPlus /> Add to Quote
                      </>
                    )}
                  </button>
                </div>
              );
            })
          )}
        </div>

        {/* Footer */}
        <div className="px-6 py-3 border-t border-surface-200 bg-surface-50 flex items-center justify-between text-xs text-surface-500">
          <span>Showing {filtered.length} of {items.length} live in-stock items</span>
          <button
            type="button"
            onClick={onClose}
            className="btn-primary text-xs py-1.5 px-4"
          >
            Done
          </button>
        </div>
      </div>
    </div>
  );
}

export default TallyStockPicker;
