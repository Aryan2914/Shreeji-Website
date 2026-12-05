# Shreeji Infotech — TallyPrime Read-Only Inventory Sync

Connects your local **TallyPrime** to `shreeji-shop` (`https://shreeji-shop-mu.vercel.app`) and `https://shreejiinfo.in/store/` with **zero risk to your main Tally data**.

## Safety Guarantees
1. **100% Read-Only**: Only sends `<TALLYREQUEST>Export</TALLYREQUEST>` XML to `http://127.0.0.1:9000`. Zero `Import`, `Alter`, `Create`, or `Delete` XML exists in the codebase.
2. **Zero Purchase / Cost Price Export**: Never queries `$StandardCost`, `$ClosingRate`, `$OpeningRate`, `$LastPurchaseRate`, or `$ClosingValue`. Only syncs **Standard Selling Price** (`$StandardPrice`), **MRP**, **Stock Quantity**, **HSN**, and **GST%**.
3. **Niche Group Allow-List (Fail-Closed)**: Only items inside the exact Stock Groups you list in `config.json -> allowedGroups` are synced. Internal groups never leave your PC.
4. **Outbound-Only + HMAC-SHA256 Signed**: No firewall ports are opened on your office PC. Every upload is signed with HMAC-SHA256 and validated on Vercel with strict Zod schemas.

---

## 4-Step Setup on Your TallyPrime PC

### Step 1: Enable TallyPrime Local XML Server (Port 9000)
1. Open **TallyPrime** with your company loaded.
2. Press **F1 (Help)** → **Settings** → **Connectivity** → **Client/Server Configuration**.
3. Set **TallyPrime acts as**: `Both` (or `Server`) and **Port**: `9000`.
4. *(Recommended Extra Lock)*: Press **Alt+K (Company)** → **User Roles**, create a **Display-Only** user (disallow *Create / Alter / Delete* on Vouchers & Masters) if you run Tally with security control enabled.

### Step 2: List Your Exact Stock Groups (Read-Only)
```powershell
cd tally-sync
npm run list-groups
```
Copy the exact niche group names you want synced into `tally-sync/config.json` under `"allowedGroups"`, for example:
```json
"allowedGroups": ["Online RAM", "Online SSD", "Networking Cat6", "Industrial M12"]
```

### Step 3: Preview With Dry-Run (Uploads Nothing)
```powershell
npm run dry-run
```
Inspect the printed table and `last-dry-run.json` to confirm **only** your chosen groups and **selling prices** appear (zero cost prices).

### Step 4: Run Live Sync & Optional 10-Minute Auto-Sync
```powershell
npm run sync
```
To sync automatically in the background every 10 minutes on Windows:
```powershell
powershell -ExecutionPolicy Bypass -File .\install-scheduler.ps1
```
