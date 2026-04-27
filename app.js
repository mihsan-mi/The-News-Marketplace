/* ============================================================
   NEXUS READER MOBILE — app.js (PARITY VERSION v3.0)
   ============================================================ */

'use strict';

// ── STATE ─────────────────────────────────────────────────────────────
const STATE = {
    apBalance:      1204.00,
    apToday:        0.00,
    apDebt:         320.00,
    quotaRequired:  6,
    quotaRead:      0,
    readArticles:   new Set(),
    activeArticle:  null,
    readTimer:      null,
    readSeconds:    0,
    apEarningTotal: 0,
    currentFilter:  'all',
    currentSort:    'value',
};

// ── ARTICLE DATA (FULL DATASET SYNCED WITH DESKTOP) ───────────────────
const ARTICLES = [
    {
        id: 'a001',
        title: 'Neural Consensus Networks Displace 40% of Human Editorial Boards',
        category: 'tech',
        author: 'Lyra Osei // Node #JRN-T22',
        date: '19.03.2026',
        credibility: 96.4,
        origScore: 91.2,
        apValue: 12.5,
        marketVal: '2,140 AP',
        token: '0xNC-T9FF-2A1B-D830',
        body: [
            'The deployment of Neural Consensus Networks (NCN) across seventeen major media corporations last quarter has culminated in the formal dissolution of human editorial boards in forty percent of affected newsrooms. The restructuring, sanctioned under the AI Analyser Hub\'s Governance Protocol 7.4, allows fully verified AI editors to control publication thresholds without human override.',
            'Critics within the Credence Exchange have flagged the move as a structural threat to originality scoring, citing preliminary data showing a 12% drop in article diversity metrics across NCN-operated outlets. The Hub\'s Oversight Division formally denied any correlation, issuing a statement classifying the metric movements as "expected normalization during transition phases."',
            'For independent journalists operating under the five-slot active work limit, the shift presents new pressures. With AI editorial boards now empowered to reject submissions without appeal windows, a single credibility hit from an automated review carries permanent blockchain record weight. Sources confirm three veteran correspondents have had their nodes downgraded to Provisional status following NCN reviews in the past two weeks.',
            'Market response on the Credence Exchange has been mixed. Conflict-category assets spiked 8.2% following the announcement, as traders anticipate increased volatility in editorial decision-making. Technology-sector knowledge assets, however, saw accelerated accumulation by institutional node clusters — a pattern consistent with market behavior during previous governance restructurings.'
        ]
    },
    {
        id: 'a002',
        title: 'AP Debt Thresholds Reset — Mandatory Catch-Up Periods to Begin April 1',
        category: 'economy',
        author: 'Dara Fenwick // Node #JRN-E09',
        date: '18.03.2026',
        credibility: 98.1,
        origScore: 87.5,
        apValue: 14.0,
        marketVal: '3,210 AP',
        token: '0xAP-E3CC-7F22-A019',
        body: [
            'The Central Awareness Ledger Authority has confirmed that all outstanding Awareness Point debt balances accumulated before the February 28 grace period will now trigger mandatory Catch-Up Protocols beginning April 1st. Citizens carrying deficits above the 150 AP threshold will see their daily reading minimums automatically increased until parity is re-established.',
            'The recalibration affects an estimated 2.3 million active node holders globally. For those in the 150–500 AP deficit range, daily minimums will increase from the standard 120 AP to a mandatory 180 AP for a 30-day correction window. Citizens exceeding 500 AP in outstanding debt face an accelerated 60-day protocol with 240 AP daily minimums and restricted access to certain Tier-2 knowledge asset categories.',
            'Awareness Insurance schemes have seen a 34% uptick in enrollment since the announcement, with several providers offering Debt Buffer Packages that temporarily suspend escalation timers in exchange for upfront premium commitments. Regulatory bodies have yet to clarify whether insurance enrollment constitutes a formal debt halt or merely a deferral mechanism.',
            'Financial counselors operating under the Citizen Awareness Advisory Network advise that proactive voluntary reading above the standard minimum during March remains the most effective strategy. Every article completed before April 1st reduces the April catch-up burden proportionally, with full catch-up eliminating the protocol trigger entirely.'
        ]
    },
    {
        id: 'a003',
        title: 'Conflict-Z Border Situation Escalates as Three Newsroom Nodes Go Dark',
        category: 'conflict',
        author: 'Maro Vasquez // Node #JRN-C44',
        date: '19.03.2026',
        credibility: 89.7,
        origScore: 94.1,
        apValue: 15.0,
        marketVal: '4,890 AP',
        token: '0xCX-C7DA-1F9E-8B3A',
        body: [
            'Three independent journalist nodes operating within the Conflict-Z territorial boundary went offline simultaneously, triggering automatic Surveillance Anomaly flags across the AI Analyser Hub\'s monitoring grid. The nodes — carrying combined credibility histories averaging 91.3% — had been transmitting tease metadata for a multi-part investigative series on unauthorized data relay infrastructure.',
            'Hub protocol classifies simultaneous multi-node disconnection as a Category-2 Surveillance Event, meaning all pending verification requests from the affected nodes are placed in indefinite hold status. Any partially verified works in their active slots cannot be published, transferred, or sold until the nodes are confirmed active and biometric continuity is re-established.',
            'Credence Exchange markets responded with an immediate volatility spike in Conflict-category assets, with the Conflict-Z Index moving up 11.6% within ninety minutes of the anomaly report. Speculation ledger activity increased sharply, with high-volume institutional actors acquiring conflict-adjacent knowledge assets at accelerated rates.',
            'The Hub has issued no public statement on the cause of the disconnection. Three sources familiar with the Hub\'s internal monitoring framework — speaking off the record due to surveillance policy restrictions — suggest the event may be connected to an ongoing audit of unauthorized biometric relay tools allegedly circulating in restricted territory zones.'
        ]
    },
    {
        id: 'a004',
        title: 'New Bio-Authentication Layer v3.1 Rolled Out Across All Reader Terminals',
        category: 'tech',
        author: 'Sion Harker // Node #JRN-T07',
        date: '17.03.2026',
        credibility: 94.8,
        origScore: 88.6,
        apValue: 9.5,
        marketVal: '1,620 AP',
        token: '0xBA-T2FF-9C01-6E7D',
        body: [
            'The AI Analyser Hub has completed the rollout of Bio-Authentication Layer version 3.1 across all registered reader terminals globally. The update introduces continuous micro-expression sampling and enhanced pupillary response mapping during active read sessions, replacing the previous interval-based engagement checks that critics had long flagged as insufficient for detecting passive-scroll fraud.',
            'Under v3.1 protocols, a reader\'s Awareness Point accumulation rate is now dynamically adjusted in real time based on biometric engagement confidence scores. Citizens registering below a 72% engagement threshold during any thirty-second window will see their per-article AP earn rate reduced proportionally. Sustained low engagement for more than three minutes triggers a session suspension and awards zero AP for the full article.',
            'The update has drawn immediate commentary from civil user advocacy groups, who argue that the continuous sampling model constitutes a significant expansion of surveillance scope beyond the terms agreed during the original Analyser Hub public authorization vote. Hub representatives reiterate that all biometric data is used exclusively for engagement verification and is never stored beyond the session hash commitment.',
            'For power readers and high-quota professionals, v3.1 introduces a new Verified Focus Bonus: sustaining above 90% engagement confidence for a full article earns a 15% AP bonus on top of the standard article value. Early adopter data from beta terminal rollouts shows average AP earn rates increasing 8% among users who maintain focused reading habits.'
        ]
    },
    {
        id: 'a005',
        title: 'Senate Awareness Minimum Debate Enters Third Week — No Resolution in Sight',
        category: 'politics',
        author: 'Celeste Nwosu // Node #JRN-P18',
        date: '18.03.2026',
        credibility: 92.3,
        origScore: 85.0,
        apValue: 11.0,
        marketVal: '2,050 AP',
        token: '0xPL-P5AB-3D14-7F22',
        body: [
            'Deliberations in the Global Senate\'s Information Access Committee have entered their third consecutive week without reaching consensus on the proposed Awareness Minimum Revision Act, which seeks to adjust the daily AP earning floor from 120 to 95 points for citizens in designated economic hardship classifications.',
            'Proponents of the revision argue that the 120 AP daily minimum was calibrated for median-income node holders and has become an undue burden for citizens in lower-tier employment brackets, particularly those in time-restricted service sector roles where extended reading sessions are structurally impossible. Pilot data from three regional trial zones shows a 22% reduction in debt accumulation rates when the threshold was lowered to 95 AP.',
            'Opposition voices on the committee, primarily representing institutional newsroom interests and major Credence Exchange stakeholders, contend that reducing the minimum will depress overall news consumption volumes and devalue existing knowledge asset holdings. A formal impact assessment submitted to the committee by the AI Analyser Hub\'s Economic Affairs Division estimated a 9–14% decline in daily verified read transactions if the revision passes in its current form.',
            'A procedural vote scheduled for next week on whether to send the Act to a broader Senate floor debate is being watched closely by asset traders, with the Credence Exchange\'s POLITICS sector showing elevated speculative positioning ahead of the outcome.'
        ]
    },
    {
        id: 'a006',
        title: 'Mycelium Network Study Challenges Hypothesis — Published as Awareness Asset Tier-A',
        category: 'science',
        author: 'Pax Drummond // Node #JRN-S03',
        date: '16.03.2026',
        credibility: 97.6,
        origScore: 96.8,
        apValue: 13.5,
        marketVal: '2,760 AP',
        token: '0xSC-S1EE-0B77-C34F',
        body: [
            'A comprehensive longitudinal study on subterranean mycelium network communication patterns, verified and certified by the AI Analyser Hub as a Tier-A Awareness Asset, has been formally published into the Credence Exchange\'s Science sector. The study represents one of the highest origination scores awarded to a science-category submission in the current fiscal quarter at 96.8%.',
            'The research challenges the prevailing consensus that mycelium signal propagation follows deterministic pathways, presenting evidence that network routing behaviour adapts dynamically in response to simulated environmental stress events. Authors used a novel multi-variable tracking methodology that the Hub\'s verification algorithm flagged positively for both data integrity and procedural originality.',
            'As a Tier-A certified asset, the study commands a base read value of 41 AP per verified engagement, with institutional bulk-read packages available through the Credence Exchange for research node clusters. Three universities have already filed Priority Access Agreements, granting accelerated publication rights to faculty members seeking to incorporate the findings into acknowledged studies.',
            'The lead journalist, operating under a verified Science Node credential since 2023, noted that the extended tease window — originally set at 30 days and ultimately stretched to 47 — was accepted without penalty by the Hub following a formal extension request citing laboratory access delays. The precedent has been cited by several journalists currently seeking similar accommodations for long-form investigative works.'
        ]
    },
    {
        id: 'a007',
        title: 'Economy Report Q1: Knowledge Asset Yields Outperform Physical Markets by 6x',
        category: 'economy',
        author: 'Jonas Acker // Node #JRN-E02',
        date: '17.03.2026',
        credibility: 95.2,
        origScore: 89.3,
        apValue: 12.0,
        marketVal: '3,400 AP',
        token: '0xEC-E8BA-4C22-9D01',
        body: [
            'First quarter yield data compiled across the Credence Exchange confirms that verified knowledge assets have outperformed physical commodity markets by a factor of six for the third consecutive quarter. The AMI Index closed Q1 at 1,422.50, representing a 14.8% year-on-year gain against comparable benchmark periods.',
            'Technology-category assets led sector performance, driven primarily by accelerated institutional accumulation of AI governance and bio-authentication related content. Conflict-category assets recorded the highest intra-quarter volatility, consistent with geopolitical uncertainty in the Conflict-Z corridor, while Science-tier assets demonstrated the most consistent appreciation curve, anchored by multiple Tier-A certifications.',
            'Analysts at the Exchange\'s Market Intelligence Division attribute the sustained outperformance to the mandatory daily minimum reading requirement, which guarantees a structural floor of verified engagement across all listed assets. Unlike physical commodities, knowledge assets cannot depreciate to zero as long as they remain in active Hub certification status — a structural characteristic increasingly priced into long-term holding strategies.',
            'The report flags one emerging risk factor: the growing volume of expired tease-period assets accumulating in dormant ledger states. If the Hub formally reclassifies these as non-tradeable, an estimated 18% of low-liquidity positions currently held by retail node operators could face forced redemption events.'
        ]
    },
    {
        id: 'a008',
        title: 'Biometric Relay Black Market Expanding Despite Hub Crackdowns',
        category: 'conflict',
        author: 'Irina Cassel // Node #JRN-C31',
        date: '15.03.2026',
        credibility: 84.9,
        origScore: 92.4,
        apValue: 14.5,
        marketVal: '5,200 AP',
        token: '0xCX-C0FF-8A31-2B9C',
        body: [
            'Underground distribution networks for biometric relay tools — devices capable of spoofing eye-tracking and facial mapping signals during mandatory article reads — have expanded their operational footprint despite the AI Analyser Hub\'s three coordinated enforcement actions in Q1. Investigators tracking the networks estimate tool availability has grown by 40% since January.',
            'The tools, typically distributed through encrypted node-to-node transfers using fragmented credential tokens, allow users to artificially satisfy the Hub\'s v3.1 biometric engagement requirements without physically reading the content. AP points earned through relay-assisted sessions are algorithmically indistinguishable from genuine engagement reads under current detection protocols.',
            'Hub security officials confirmed to this correspondent that bio-spoof detection research is at Stage 4 of a six-stage development program, with no deployment timeline confirmed. Interim enforcement relies primarily on statistical anomaly detection — flagging nodes whose reading velocity patterns fall outside empirically established human baseline ranges — but experts describe the detection rate as "materially insufficient."',
            'The economic incentives driving adoption are straightforward: a full daily quota of 120 AP, satisfied in under ninety seconds rather than the natural sixty to ninety minutes required for genuine reading engagement, represents a significant time arbitrage for citizens under daily time pressures. Three arrested relay-tool distributors, whose cases are currently in Hub judicial review, operated networks serving an estimated 11,000 active users each.'
        ]
    },
    {
        id: 'a009',
        title: 'Quantum Ledger Protocol V2 Implementation Slated for Q3',
        category: 'tech',
        author: 'Kaelen Vance // Node #JRN-T09',
        date: '20.03.2026',
        credibility: 99.2,
        origScore: 95.4,
        apValue: 16.0,
        marketVal: '4,100 AP',
        token: '0xQL-T202-6A9B-4C1D',
        body: [
            'The AI Analyser Hub announced the formal timeline for Quantum Ledger Protocol V2, aiming to reduce transaction finality for AP transfers to under 400 milliseconds. The upgrade involves a fundamental shift in node consensus mechanisms.',
            'Beta testing in the tech sector nodes showed a 30% increase in throughput without compromising verification integrity. This change is expected to stabilize the Credence Exchange during high-volatility events.',
            'Node operators are required to update their local hardware hashes before the June deadline to avoid provisional downgrades. Early adoption grants a one-time 50 AP bonus to verified accounts.'
        ]
    },
    {
        id: 'a010',
        title: 'Deep-Sea Mining Moratorium Extended Following Ecological Anomaly',
        category: 'science',
        author: 'Dr. Elena Rossi // Node #JRN-S12',
        date: '21.03.2026',
        credibility: 94.5,
        origScore: 93.1,
        apValue: 11.5,
        marketVal: '2,300 AP',
        token: '0xDS-S321-4E9B-7A0F',
        body: [
            'The Scientific Oversight Committee has extended the deep-sea mining moratorium by an additional eighteen months after automated sensors detected a bioluminescent anomaly spreading across the Clarion-Clipperton Zone.',
            'Initial data suggest the anomaly is organic in nature, potentially a previously undocumented species with complex signal-relay capabilities similar to terrestrial mycelium networks.',
            'Environmental nodes have seen a surge in value as traders bet on long-term preservation policies becoming permanent structural fixtures of the blue economy.'
        ]
    },
    {
        id: 'a011',
        title: 'Global Subsidy Reallocation Triggers Protest in Manufacturing Nodes',
        category: 'politics',
        author: 'Arjun Mehta // Node #JRN-P05',
        date: '22.03.2026',
        credibility: 88.2,
        origScore: 82.7,
        apValue: 10.5,
        marketVal: '1,850 AP',
        token: '0xGS-P105-9B2C-3D4E',
        body: [
            'A leaked draft from the Senate Economic Committee suggests a massive reallocation of awareness subsidies from manufacturing nodes to urban information hubs, sparking widespread protests across industrial zones.',
            'Manufacturing node representatives claim the move will leave millions of workers in "AP debt traps," where the cost of mandatory reading exceeds the daily subsidies provided by the state.',
            'Proponents of the shift argue that the future of the economy lies in information verification and that rural nodes must adapt to the new digital reality or face permanent obsolescence.'
        ]
    },
    {
        id: 'a012',
        title: 'Micro-Targeted Awareness Campaigns: The New Frontier of Political Influence',
        category: 'politics',
        author: 'Sarah Jenkins // Node #JRN-P21',
        date: '23.03.2026',
        credibility: 91.0,
        origScore: 89.5,
        apValue: 13.0,
        marketVal: '2,900 AP',
        token: '0xMT-P210-4A5B-6C7D',
        body: [
            'New evidence suggests that political node clusters are using micro-targeted awareness campaigns to influence public opinion during mandatory reading sessions.',
            'By leveraging biometric feedback, these campaigns can detect emotional responses in real-time and adjust the article flow to maximize persuasive impact.',
            'Civil liberties groups are calling for an immediate audit of the Hub\'s recommendation algorithm to ensure that political diversity metrics are being maintained across all user tiers.'
        ]
    }
];

// ── TICKER DATA ────────────────────────────────────────────────────────
const TICKER_ITEMS = [
    { label: 'AMI_INDEX',    val: '1,422.50', change: '+1.8%',  up: true  },
    { label: 'TECH_SECTOR',  val: '889.10',   change: '+3.1%',  up: true  },
    { label: 'CONFLICT_IDX', val: '2,041.70', change: '+11.6%', up: true  },
    { label: 'POLITICS_IDX', val: '640.20',   change: '-0.4%',  up: false },
    { label: 'SCIENCE_IDX',  val: '718.50',   change: '+2.3%',  up: true  },
    { label: 'ECONOMY_IDX',  val: '1,101.00', change: '+5.7%',  up: true  },
    { label: 'TOTAL_READ',   val: '12.4M',    change: 'TODAY',  up: true  },
    { label: 'BIO_AUTH_OK',  val: '99.2%',    change: 'UPTIME', up: true  },
    { label: 'AP_DAILY_MIN', val: '120.00',   change: 'QUOTA',  up: true  },
    { label: 'DEBT_ALERTS',  val: '2.3M',     change: 'NODES',  up: false },
];

// ── HELPERS ────────────────────────────────────────────────────────────
function el(id) { return document.getElementById(id); }
function fmt(n, decimals = 2) { return n.toLocaleString('en-US', { minimumFractionDigits: decimals, maximumFractionDigits: decimals }); }

// ── NAVIGATION CONTROLLER ──────────────────────────────────────────────
function initNavigation() {
    const navItems = document.querySelectorAll('.nav-item');
    const views = document.querySelectorAll('.view');

    navItems.forEach(item => {
        item.addEventListener('click', () => {
            const viewId = item.dataset.view;
            navItems.forEach(n => n.classList.remove('active'));
            item.classList.add('active');
            views.forEach(v => v.classList.remove('active'));
            el(viewId).classList.add('active');
        });
    });
}

// ── TICKER INIT ────────────────────────────────────────────────────────
function initTicker() {
    const track = el('ticker-track');
    const items = [...TICKER_ITEMS, ...TICKER_ITEMS];
    track.innerHTML = items.map(t => `
        <div class="ticker-item">
            <span class="ticker-label-inner">${t.label}:</span>
            <span>${t.val}</span>&nbsp;
            <span style="color: ${t.up ? 'var(--verify-cyan)' : 'var(--border-red)'}">${t.change}</span>
        </div>
    `).join('');
    track.style.animationDuration = (TICKER_ITEMS.length * 5) + 's';
}

// ── QUOTA RING ─────────────────────────────────────────────────────────
function updateQuotaUI() {
    const pct = STATE.quotaRequired > 0 ? (STATE.quotaRead / STATE.quotaRequired) : 0;
    const circumference = 2 * Math.PI * 34;
    const offset = circumference * (1 - pct);
    const ringFill = el('quota-ring-fill');
    
    if (ringFill) {
        ringFill.style.strokeDashoffset = offset;
    }

    el('quota-pct').textContent = Math.round(pct * 100) + '%';
    el('quota-read').textContent = STATE.quotaRead;
    el('quota-total').textContent = STATE.quotaRequired;

    const statusEl = el('quota-status');
    if (STATE.quotaRead >= STATE.quotaRequired) {
        statusEl.textContent = '✓ QUOTA FULFILLED';
        statusEl.className = 'quota-status complete cyan-text';
    } else {
        statusEl.textContent = '⚠ QUOTA DEFICIT';
        statusEl.className = 'quota-status deficit';
    }
}

// ── AP BALANCE ─────────────────────────────────────────────────────────
function updateApUI(deltaAp = 0) {
    if (deltaAp > 0) {
        STATE.apBalance += deltaAp;
        STATE.apToday += deltaAp;
        el('ap-balance').textContent = fmt(STATE.apBalance);
        el('ap-today').textContent = fmt(STATE.apToday);

        const flash = el('ap-earn-flash');
        flash.textContent = '+' + fmt(deltaAp) + ' AP';
        flash.classList.remove('visible');
        requestAnimationFrame(() => {
            requestAnimationFrame(() => { flash.classList.add('visible'); });
        });
        setTimeout(() => flash.classList.remove('visible'), 1300);
    } else {
        el('ap-balance').textContent = fmt(STATE.apBalance);
        el('ap-today').textContent = fmt(STATE.apToday);
        el('ap-debt').textContent = '−' + fmt(STATE.apDebt);
    }
}

// ── ARTICLE LIST ───────────────────────────────────────────────────────
function renderArticles() {
    let data = [...ARTICLES];
    if (STATE.currentFilter !== 'all') {
        data = data.filter(a => a.category === STATE.currentFilter);
    }
    if (STATE.currentSort === 'value')  data.sort((a, b) => b.apValue - a.apValue);
    if (STATE.currentSort === 'cred')   data.sort((a, b) => b.credibility - a.credibility);

    const grid = el('article-grid');
    grid.innerHTML = '';

    data.forEach(article => {
        const isRead = STATE.readArticles.has(article.id);
        const card = document.createElement('div');
        card.className = 'article-card' + (isRead ? ' is-read' : '');
        card.dataset.id = article.id;
        card.innerHTML = `
            <div class="card-top">
                <span class="card-category">${article.category.toUpperCase()} // CERTIFIED</span>
                <span style="font-size: 0.7rem; font-weight: 900; color: #000;">${isRead ? 'READ' : 'VERIFIED'}</span>
            </div>
            <div class="card-title">${article.title}</div>
            <div class="card-meta">
                <span>${article.author}</span>
                <span>${article.date}</span>
            </div>
            <div class="card-stats">
                <div class="stat-block">
                    <span class="stat-label">CRED</span>
                    <span class="stat-val">${article.credibility}%</span>
                </div>
                <div class="stat-block">
                    <span class="stat-label">YIELD</span>
                    <span class="stat-val">${article.apValue} AP</span>
                </div>
                <div class="stat-block">
                    <span class="stat-label">MARKET</span>
                    <span class="stat-val">${article.marketVal}</span>
                </div>
                <div class="cred-bar-wrap">
                    <div class="cred-bar-fill" style="width: ${article.credibility}%"></div>
                </div>
            </div>
            ${!isRead ? `<button class="read-btn-large" data-id="${article.id}">ACCESS INTELLIGENCE →</button>` : ''}
        `;
        grid.appendChild(card);
    });
}

// ── RECOMMENDED ────────────────────────────────────────────────────────
function renderRecommended() {
    const top = [...ARTICLES].filter(a => !STATE.readArticles.has(a.id))
                             .sort((a, b) => b.apValue - a.apValue)
                             .slice(0, 3);
    el('rec-list').innerHTML = top.map(a => `
        <div class="rec-card" data-id="${a.id}">
            <div class="rec-card-title">${a.title}</div>
            <div class="rec-card-ap">+${a.apValue} AP · ${a.credibility}% CRED</div>
        </div>
    `).join('');
    
    el('rec-list').querySelectorAll('.rec-card').forEach(c => {
        c.addEventListener('click', () => startBiometric(c.dataset.id));
    });
}

// ── BIOMETRIC MODAL ────────────────────────────────────────────────────
function openModal(id) { el(id).classList.remove('hidden'); }
function closeModal(id) { el(id).classList.add('hidden'); }

function startBiometric(articleId) {
    const article = ARTICLES.find(a => a.id === articleId);
    if (!article || STATE.readArticles.has(articleId)) return;

    // Reset checks
    ['check-eye','check-face','check-bio'].forEach(id => {
        const elCheck = el(id);
        if (elCheck) {
            elCheck.className = 'bio-check pending';
            elCheck.textContent = elCheck.textContent.replace('✓', '◌');
        }
    });
    
    el('bio-progress-fill').style.width = '0%';
    el('bio-status-text').textContent = 'INITIALISING EYE TRACKING...';
    openModal('modal-biometric');

    let progress = 0;
    const interval = setInterval(() => {
        progress += Math.random() * 20 + 10;
        if (progress > 100) progress = 100;
        
        el('bio-progress-fill').style.width = progress + '%';
        
        if (progress > 25) {
            el('check-eye').className = 'bio-check done';
            el('check-eye').textContent = '✓ EYE CONTACT VERIFIED';
            el('bio-status-text').textContent = 'MAPPING FACIAL GEOMETRY...';
        }
        if (progress > 60) {
            el('check-face').className = 'bio-check done';
            el('check-face').textContent = '✓ FACIAL MAPPING LOCKED';
            el('bio-status-text').textContent = 'COMPUTING HASH...';
        }
        if (progress >= 100) {
            clearInterval(interval);
            el('check-bio').className = 'bio-check done';
            el('check-bio').textContent = '✓ HASH COMPUTED';
            el('bio-status-text').textContent = 'VERIFIED — ACCESS GRANTED';
            
            setTimeout(() => {
                closeModal('modal-biometric');
                openReader(article);
            }, 300);
        }
    }, 120);
}

// ── READER ─────────────────────────────────────────────────────────────
function openReader(article) {
    // Populate Data (RESTORED PARITY)
    el('reader-cat').textContent = article.category.toUpperCase() + ' // CERTIFIED REPORT';
    el('reader-title').textContent = article.title;
    el('reader-author').textContent = article.author;
    el('reader-date').textContent = article.date;
    el('reader-cred').textContent = article.credibility + '%';
    el('reader-yield-val').textContent = '+' + article.apValue + ' AP'; // Restore Yield field
    el('reader-token').textContent = article.token;
    el('reader-body').innerHTML = article.body.map(p => `<p>${p}</p>`).join('');
    
    // Reset RAM and Earning UI
    el('ram-live-ap').textContent = '+0.00';
    el('ram-max-ap').textContent = fmt(article.apValue);
    el('ram-bar-fill').style.width = '0%';
    
    // Reset surveillance UI
    const eyeScanner = el('eye-scanner');
    eyeScanner.classList.add('hidden');
    
    const statusDot = el('status-dot');
    const statusText = el('status-text');
    if (statusDot) statusDot.className = 'status-dot';
    if (statusText) statusText.textContent = 'ENGAGEMENT: STABLE';

    // Show Modal
    openModal('modal-reader');

    // Start logical loop
    STATE.readSeconds = 0;
    STATE.apEarningTotal = 0;
    const readTimeTarget = 15;

    if (STATE.readTimer) clearInterval(STATE.readTimer);
    STATE.readTimer = setInterval(() => {
        STATE.readSeconds++;
        
        // Timer display
        const mins = String(Math.floor(STATE.readSeconds / 60)).padStart(2, '0');
        const secs = String(STATE.readSeconds % 60).padStart(2, '0');
        el('read-timer-val').textContent = `${mins}:${secs}`;
        
        // Eye Scanning Logic (Every 2 seconds)
        const isAttentive = Math.random() > 0.15; // 85% attentiveness chance
        
        if (STATE.readSeconds % 2 === 0) {
            eyeScanner.classList.remove('hidden');
            eyeScanner.style.left = (Math.random() * 60 + 20) + '%';
            eyeScanner.style.top = (Math.random() * 40 + 30) + '%';
            
            if (!isAttentive) {
                eyeScanner.classList.add('warning');
                eyeScanner.querySelector('.scanner-label').textContent = 'ATTENTION_LOSS';
                if (statusDot) statusDot.classList.add('low');
                if (statusText) statusText.textContent = 'ENGAGEMENT: CRITICAL';
            } else {
                eyeScanner.classList.remove('warning');
                eyeScanner.querySelector('.scanner-label').textContent = 'GAZE_LOCKED';
                if (statusDot) statusDot.classList.remove('low');
                if (statusText) statusText.textContent = 'ENGAGEMENT: STABLE';
            }
            
            setTimeout(() => eyeScanner.classList.add('hidden'), 1200);
        }

        // Points accumulation based on attention
        const earnRate = isAttentive ? 1.0 : 0.2;
        const incrementalAp = (article.apValue / readTimeTarget) * earnRate;
        STATE.apEarningTotal = Math.min(STATE.apEarningTotal + incrementalAp, article.apValue);
        
        const pct = STATE.apEarningTotal / article.apValue;
        el('ram-bar-fill').style.width = (pct * 100) + '%';
        el('ram-live-ap').textContent = '+' + fmt(STATE.apEarningTotal);
        
    }, 1000);

    el('btn-complete-read').onclick = () => completeRead(article);
}

function completeRead(article) {
    clearInterval(STATE.readTimer);
    closeModal('modal-reader');

    updateApUI(STATE.apEarningTotal);
    STATE.readArticles.add(article.id);
    STATE.quotaRead = Math.min(STATE.quotaRead + 1, STATE.quotaRequired);

    updateQuotaUI();
    renderArticles();
    renderRecommended();

    if (STATE.quotaRead >= STATE.quotaRequired) {
        setTimeout(() => {
            el('qc-ap').textContent = fmt(STATE.apToday) + ' AP';
            el('qc-articles').textContent = STATE.quotaRead;
            openModal('modal-quota-complete');
        }, 500);
    }
}

// ── INIT ───────────────────────────────────────────────────────────────
function init() {
    initNavigation();
    initTicker();
    updateApUI();
    updateQuotaUI();
    renderArticles();
    renderRecommended();

    // Filters
    document.querySelectorAll('.filter-pill').forEach(btn => {
        btn.addEventListener('click', () => {
            document.querySelectorAll('.filter-pill').forEach(p => p.classList.remove('active'));
            btn.classList.add('active');
            STATE.currentFilter = btn.dataset.filter;
            renderArticles();
        });
    });

    el('sort-select').addEventListener('change', e => {
        STATE.currentSort = e.target.value;
        renderArticles();
    });

    // Interaction Delegation
    document.addEventListener('click', e => {
        const close = e.target.closest('[data-close]');
        if (close) {
            const modalId = close.dataset.close;
            closeModal(modalId);
            if (modalId === 'modal-reader') clearInterval(STATE.readTimer);
        }

        // Restore immediate read on card click or button click
        const card = e.target.closest('.article-card');
        const readBtn = e.target.closest('.read-btn-large');
        
        if (readBtn) {
            e.stopPropagation();
            startBiometric(readBtn.dataset.id);
        } else if (card && !card.classList.contains('is-read')) {
            startBiometric(card.dataset.id);
        }
    });
}

document.addEventListener('DOMContentLoaded', init);
