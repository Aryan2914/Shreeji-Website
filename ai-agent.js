// ── Shreeji Infotech AI Assistant Script (Live TallyPrime Stock-Aware & Secure) ──

document.addEventListener('DOMContentLoaded', () => {
    const aiFloat = document.getElementById('aiFloat');
    const aiChatWindow = document.getElementById('aiChatWindow');
    const aiCloseBtn = document.getElementById('aiCloseBtn');
    const aiChatMessages = document.getElementById('aiChatMessages');
    const aiChatInput = document.getElementById('aiChatInput');
    const aiSendBtn = document.getElementById('aiSendBtn');
    const aiSuggestions = document.getElementById('aiSuggestions');

    if (!aiFloat || !aiChatWindow) return;

    const LIVE_INVENTORY_URL = 'https://shreeji-shop-mu.vercel.app/api/inventory';
    let liveInventoryCache = null;
    let liveInventoryFetchedAt = 0;

    async function getLiveInventory() {
        if (liveInventoryCache && Date.now() - liveInventoryFetchedAt < 5 * 60 * 1000) {
            return liveInventoryCache;
        }
        try {
            const res = await fetch(LIVE_INVENTORY_URL, {
                headers: { Accept: 'application/json' },
                cache: 'no-store',
            });
            if (!res.ok) return [];
            const data = await res.json();
            if (data && data.synced && Array.isArray(data.items)) {
                liveInventoryCache = data.items;
                liveInventoryFetchedAt = Date.now();
                return liveInventoryCache;
            }
        } catch {
            // Silent fallback when offline
        }
        return liveInventoryCache || [];
    }

    function searchLiveTallyItems(userText, items) {
        if (!Array.isArray(items) || items.length === 0) return [];
        const stopWords = new Set([
            'do', 'you', 'have', 'is', 'are', 'in', 'stock', 'available', 'price', 'cost',
            'rate', 'quote', 'need', 'want', 'buy', 'looking', 'for', 'the', 'a', 'an',
            'please', 'tell', 'me', 'about', 'any', 'best', 'today', 'now', 'showroom',
            'ahmedabad', 'shreeji', 'infotech', 'can', 'i', 'get', 'how', 'much', 'of',
            'with', 'and', 'or', 'to', 'my', 'your'
        ]);

        const tokens = userText
            .toLowerCase()
            .replace(/[^a-z0-9.+/\-\s]/g, ' ')
            .split(/\s+/)
            .filter(t => t.length >= 2 && !stopWords.has(t));

        if (tokens.length === 0) return [];

        const scored = [];
        for (const item of items) {
            const hay = `${item.tally_name} ${item.group} ${item.sku}`.toLowerCase();
            let score = 0;
            for (const tok of tokens) {
                if (hay.includes(tok)) {
                    score += tok.length >= 4 ? 3 : 2;
                }
            }
            const isAvailable = typeof item.in_stock === 'boolean' ? item.in_stock : item.stock_qty > 0;
            if (score > 0 && isAvailable) {
                scored.push({ item, score });
            }
        }

        scored.sort((a, b) => b.score - a.score);
        return scored.slice(0, 5).map(s => s.item);
    }

    aiFloat.addEventListener('click', () => {
        aiChatWindow.classList.toggle('open');
        if (aiChatWindow.classList.contains('open')) {
            getLiveInventory(); // Pre-warm live Tally inventory
            if (aiChatInput) aiChatInput.focus();
        }
    });

    if (aiCloseBtn) {
        aiCloseBtn.addEventListener('click', () => {
            aiChatWindow.classList.remove('open');
        });
    }

    document.querySelectorAll('.ai-suggest-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            const queryText = btn.getAttribute('data-query');
            if (queryText) {
                sendMessage(queryText);
                if (aiSuggestions) aiSuggestions.style.display = 'none';
            }
        });
    });

    if (aiSendBtn) aiSendBtn.addEventListener('click', handleUserInput);
    if (aiChatInput) {
        aiChatInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') handleUserInput();
        });
    }

    function handleUserInput() {
        if (!aiChatInput) return;
        const text = aiChatInput.value.trim();
        if (text) {
            sendMessage(text);
            aiChatInput.value = '';
        }
    }

    let chatHistory = [
        { role: "user", parts: [{ text: "Hello" }] },
        { role: "model", parts: [{ text: "Hello! I am Shreeji AI, official assistant for Shreeji Infotech. Ask me to check live showroom stock (RAM, SSD, Laptops, Monitors, Printers, Cables) or repairs." }] }
    ];

    function detectIntent(text) {
        const q = text.toLowerCase();
        if (/\b(stock|available|laptop|computer|macbook|dell|hp|lenovo|asus|acer|ram|ddr4|ddr5|ssd|nvme|hdd|hard disk|printer|router|switch|ups|cable|cat6|connector|monitor|led|lcd|processor|motherboard|pen drive|price|buy|quote)\b/.test(q)) {
            return "SALES";
        }
        if (/\b(repair|service|fix|screen|keyboard|battery|slow|broken|water|hinge|upgrade)\b/.test(q)) {
            return "REPAIR";
        }
        if (/\b(cctv|camera|security|surveillance|dvr|nvr|hikvision|cp plus)\b/.test(q)) {
            return "CCTV";
        }
        if (/\b(enterprise|business|corporate|bulk|amc|office|gst|invoice|procurement)\b/.test(q)) {
            return "ENTERPRISE";
        }
        if (/\b(address|location|where|map|contact|phone|number|call|hours|timing|email|maninagar)\b/.test(q)) {
            return "CONTACT";
        }
        return "GENERAL";
    }

    function sendMessage(userText) {
        appendMessage(userText, 'user');
        const typingEl = appendTypingIndicator();
        aiChatMessages.scrollTop = aiChatMessages.scrollHeight;

        detectAndSaveLead(userText);
        const intent = detectIntent(userText);
        fetchAIResponse(userText, intent, typingEl);
    }

    function appendMessage(text, sender) {
        const msgDiv = document.createElement('div');
        msgDiv.className = `ai-message ai-${sender}-message`;
        msgDiv.innerHTML = `<p style="white-space:pre-line;">${escapeHTML(text)}</p>`;
        aiChatMessages.appendChild(msgDiv);
        aiChatMessages.scrollTop = aiChatMessages.scrollHeight;
    }

    function appendTypingIndicator() {
        const typingDiv = document.createElement('div');
        typingDiv.className = 'ai-message ai-bot-message';
        typingDiv.id = 'aiTypingIndicator';
        typingDiv.innerHTML = `<div class="ai-typing"><span></span><span></span><span></span></div>`;
        aiChatMessages.appendChild(typingDiv);
        return typingDiv;
    }

    function escapeHTML(str) {
        return String(str).replace(/[&<>'"]/g,
            tag => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', "'": '&#39;', '"': '&quot;' }[tag] || tag)
        );
    }

    function detectAndSaveLead(text) {
        const phoneRegex = /(\+91[\-\s]?)?[6-9]\d{9}/g;
        const matches = text.match(phoneRegex);
        if (matches) {
            const phone = matches[0];
            const name = text.replace(phoneRegex, '').replace(/my name is|i am|name/gi, '').trim().substring(0, 30) || "AI Chat Visitor";
            if (window.saveLead) {
                window.saveLead({
                    type: "AI Chatbot",
                    name,
                    phone,
                    requirement: "Requested callback via AI Chatbot",
                    source: "AI Assistant Widget"
                });
            }
        }
    }

    async function fetchAIResponse(userText, intent, typingEl) {
        let botText = "";

        // 1. Check live synced TallyPrime showroom stock first for hardware/stock queries
        if (intent === "SALES" || intent === "CCTV" || /\b(stock|available|have)\b/i.test(userText)) {
            const inventory = await getLiveInventory();
            const matches = searchLiveTallyItems(userText, inventory);
            if (matches.length > 0) {
                const lines = matches.map(m => {
                    const pricePart = m.selling_price ? ` — ₹${Number(m.selling_price).toLocaleString('en-IN')}` : '';
                    const gstPart = m.gst_rate ? ` (${m.gst_rate}% GST)` : '';
                    return `• ${m.tally_name} — In stock${pricePart}${gstPart}`;
                });
                botText =
                    `Yes — available right now at our Ahmedabad showroom:\n${lines.join('\n')}\n\n` +
                    `Call/WhatsApp +91 93777 04344 for instant GST pricing & 2-hour Ahmedabad dispatch, or browse our Hardware Store.`;
            }
        }

        // 2. Otherwise try backend /api/chat or fall back to intent responder
        if (!botText) {
            try {
                const response = await fetch('/api/chat', {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify({
                        message: userText,
                        intent,
                        history: chatHistory.slice(-4)
                    })
                });
                if (!response.ok) throw new Error("Backend API unavailable");
                const data = await response.json();
                botText = data.reply;
            } catch {
                botText = getFallbackResponse(userText, intent);
            }
        }

        if (typingEl) typingEl.remove();
        appendMessage(botText, 'bot');

        chatHistory.push({ role: "user", parts: [{ text: userText }] });
        chatHistory.push({ role: "model", parts: [{ text: botText }] });
        if (chatHistory.length > 6) chatHistory = chatHistory.slice(-4);
    }

    function getFallbackResponse(userText, intent) {
        switch (intent) {
            case "SALES":
                return "We stock genuine laptops (HP, Dell, Lenovo, ASUS, Acer), DDR4/DDR5 RAM, SSDs, monitors, routers, switches, and printers with GST invoices. Ask for a specific model to check live stock, or call +91 93777 04344!";
            case "REPAIR":
                return "Shreeji Infotech provides expert laptop repairs (screen replacement, motherboard fix, speed upgrades & battery changes) with 3-month service warranty. Visit our Maninagar showroom or call +91 93777 04344!";
            case "CCTV":
                return "We design and install professional HD/IP CCTV security camera setups for home & corporate spaces in Ahmedabad. Share your Name & Phone Number to schedule a site survey & free quotation.";
            case "ENTERPRISE":
                return "We offer corporate IT procurement, GST invoicing, and Annual Maintenance Contracts (AMC) for businesses. Contact our enterprise desk at +91 93777 04344 or email sales@shreejiinfo.in.";
            case "CONTACT":
                return "Location: Sakar Complex, 5, Jawahar Chowk, Maninagar, Ahmedabad - 380008.\nPhone: +91 93777 04344\nHours: Mon–Sat 10:00 AM – 8:00 PM.";
            default:
                return "Thank you for contacting Shreeji Infotech! Ask me to check live warehouse stock (e.g. \"Do you have DDR5 RAM or 512GB SSD?\"), IT repairs, or CCTV setups — or call +91 93777 04344.";
        }
    }
});
