import { useState, useEffect } from "react";

const friends = [
  { id: 1, name: "Maya Chen", avatar: "MC", lastContact: 92, frequency: 30, interests: ["hiking", "coffee", "art"], overdue: true },
  { id: 2, name: "James Okafor", avatar: "JO", lastContact: 45, frequency: 30, interests: ["live music", "food", "football"], overdue: true },
  { id: 3, name: "Sara Lindqvist", avatar: "SL", lastContact: 12, frequency: 30, interests: ["yoga", "cinema", "wine"], overdue: false },
  { id: 4, name: "Tom Reeves", avatar: "TR", lastContact: 67, frequency: 60, interests: ["comedy", "pubs", "gaming"], overdue: true },
];

const events = {
  1: [
    { id: "e1", title: "Sunrise Hike at Box Hill", date: "Sat 5 Apr", type: "Outdoor", emoji: "🥾" },
    { id: "e2", title: "Contemporary Art Fair", date: "Sun 6 Apr", type: "Art", emoji: "🎨" },
  ],
  2: [
    { id: "e3", title: "Jazz Night at Ronnie Scott's", date: "Fri 4 Apr", type: "Music", emoji: "🎷" },
    { id: "e4", title: "Street Food Festival", date: "Sat 5 Apr", type: "Food", emoji: "🍜" },
  ],
  4: [
    { id: "e5", title: "Comedy Club Open Night", date: "Thu 3 Apr", type: "Comedy", emoji: "🎭" },
    { id: "e6", title: "Pub Quiz Championship", date: "Wed 2 Apr", type: "Social", emoji: "🍺" },
  ],
};

const draftMessages = {
  "e1-1": "Hey Maya! I was thinking about you recently — it's been way too long. There's a sunrise hike at Box Hill this Saturday that made me think of you immediately. Want to join? Would be great to catch up properly 🥾",
  "e2-1": "Maya! Random but there's a Contemporary Art Fair on Sunday and I thought of you straight away. Want to check it out together? Been ages since we've hung out ☕🎨",
  "e3-2": "James! It's been too long mate. Jazz Night at Ronnie Scott's this Friday — you in? Would be a great excuse to finally catch up 🎷",
  "e4-2": "James! Street Food Festival on Saturday, thought of you immediately. Fancy it? Long overdue catch-up 🍜",
  "e5-4": "Tom! Ages since we've seen each other. Comedy Club this Thursday — want to go? Could be a good laugh 🎭",
  "e6-4": "Tom! Pub Quiz Championship on Wednesday — this has your name on it. You in? 🍺",
};

const urgencyColor = (days, freq) => {
  const ratio = days / freq;
  if (ratio > 2) return { bg: "rgba(255,80,80,0.12)", dot: "#ff5050", label: "Way overdue" };
  if (ratio > 1) return { bg: "rgba(255,160,50,0.12)", dot: "#ffa032", label: "Overdue" };
  return { bg: "rgba(80,200,120,0.10)", dot: "#50c878", label: "On track" };
};

export default function Rekindle() {
  const [view, setView] = useState("dashboard"); // dashboard | friend | arch
  const [selectedFriend, setSelectedFriend] = useState(null);
  const [selectedEvent, setSelectedEvent] = useState(null);
  const [copied, setCopied] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => { setMounted(true); }, []);

  const openFriend = (f) => { setSelectedFriend(f); setSelectedEvent(null); setCopied(false); setView("friend"); };
  const back = () => { setView("dashboard"); setSelectedFriend(null); setSelectedEvent(null); setCopied(false); };
  const copyMsg = () => { setCopied(true); setTimeout(() => setCopied(false), 2000); };

  const overdueFriends = friends.filter(f => f.overdue);
  const msgKey = selectedEvent && selectedFriend ? `${selectedEvent}-${selectedFriend.id}` : null;
  const draft = msgKey ? draftMessages[msgKey] : null;

  return (
    <div style={{
      minHeight: "100vh",
      background: "#0e0e11",
      fontFamily: "'Georgia', serif",
      color: "#f0ede6",
      position: "relative",
      overflow: "hidden",
    }}>
      {/* Ambient blobs */}
      <div style={{ position: "fixed", inset: 0, pointerEvents: "none", zIndex: 0 }}>
        <div style={{ position: "absolute", top: "-10%", left: "-10%", width: 500, height: 500, borderRadius: "50%", background: "radial-gradient(circle, rgba(255,140,80,0.07) 0%, transparent 70%)" }} />
        <div style={{ position: "absolute", bottom: "-10%", right: "-5%", width: 400, height: 400, borderRadius: "50%", background: "radial-gradient(circle, rgba(120,80,255,0.07) 0%, transparent 70%)" }} />
      </div>

      <div style={{ position: "relative", zIndex: 1, maxWidth: 780, margin: "0 auto", padding: "0 24px 60px" }}>

        {/* Header */}
        <header style={{ paddingTop: 48, paddingBottom: 36, borderBottom: "1px solid rgba(240,237,230,0.08)" }}>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
            <div>
              <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 4 }}>
                <span style={{ fontSize: 22 }}>🔥</span>
                <h1 style={{ margin: 0, fontSize: 28, fontWeight: 400, letterSpacing: "-0.5px", color: "#f0ede6" }}>Rekindle</h1>
              </div>
              <p style={{ margin: 0, fontSize: 13, color: "rgba(240,237,230,0.4)", fontFamily: "monospace", letterSpacing: "0.05em" }}>
                who you should see · where to go · what to say
              </p>
            </div>
            <div style={{ display: "flex", gap: 8 }}>
              {["dashboard", "arch"].map(v => (
                <button key={v} onClick={() => { setView(v); setSelectedFriend(null); }}
                  style={{ padding: "7px 16px", borderRadius: 20, border: "1px solid rgba(240,237,230,0.15)", background: view === v ? "rgba(255,140,80,0.15)" : "transparent", color: view === v ? "#ffa050" : "rgba(240,237,230,0.5)", fontSize: 12, cursor: "pointer", fontFamily: "monospace", letterSpacing: "0.05em", transition: "all 0.2s" }}>
                  {v === "dashboard" ? "App" : "Architecture"}
                </button>
              ))}
            </div>
          </div>
        </header>

        {/* ARCHITECTURE VIEW */}
        {view === "arch" && (
          <div style={{ paddingTop: 40, opacity: mounted ? 1 : 0, transition: "opacity 0.4s" }}>
            <h2 style={{ fontWeight: 400, fontSize: 20, marginBottom: 6, color: "#f0ede6" }}>Technical Architecture</h2>
            <p style={{ color: "rgba(240,237,230,0.4)", fontSize: 13, marginBottom: 40, fontFamily: "monospace" }}>Full stack MVP — shippable in a weekend</p>

            {[
              {
                layer: "Frontend", color: "#ffa050", icon: "⬡",
                stack: "React + Vite",
                items: ["Dashboard — overdue friends sorted by urgency", "Friend profile + event suggestions", "AI message composer + one-tap copy", "Responsive, PWA-ready"],
                host: "Vercel (free tier)"
              },
              {
                layer: "Backend API", color: "#a78bfa", icon: "⬡",
                stack: "Node.js + Express (or FastAPI)",
                items: ["GET /friends — fetch contacts + last-contact dates", "GET /events?lat=&interests= — fetch local events", "POST /draft — Claude generates invite message", "POST /log-contact — mark friend as contacted"],
                host: "Railway (free tier)"
              },
              {
                layer: "AI Layer", color: "#34d399", icon: "⬡",
                stack: "Claude API (claude-sonnet-4-6)",
                items: ["Takes: friend name, shared interests, event details", "Returns: warm, personalised invite message", "Prompt-engineered to sound human, not robotic", "~$0.001 per draft — practically free"],
                host: "Anthropic API"
              },
              {
                layer: "Events Data", color: "#f472b6", icon: "⬡",
                stack: "Ticketmaster API + Eventbrite API",
                items: ["Both have free tiers — no upfront cost", "Filter by user location + friend interests", "Cache results to stay within rate limits", "Fallback: scrape Meetup.com"],
                host: "Third-party APIs (free)"
              },
              {
                layer: "Database", color: "#60a5fa", icon: "⬡",
                stack: "Supabase (Postgres)",
                items: ["Users table — auth + preferences", "Friends table — name, interests, contact frequency", "ContactLog table — timestamps of each interaction", "Free tier: 500MB, more than enough to start"],
                host: "Supabase (free tier)"
              },
              {
                layer: "Auth + Payments", color: "#fb923c", icon: "⬡",
                stack: "Clerk + Stripe",
                items: ["Clerk: social login in 10 mins (Google, Apple)", "Stripe: $12/month subscription, easy integration", "Free plan: 3 friends max (conversion funnel)", "Paid plan: unlimited friends + events"],
                host: "Clerk + Stripe"
              },
            ].map((layer, i) => (
              <div key={i} style={{ marginBottom: 20, padding: 24, borderRadius: 12, border: `1px solid ${layer.color}22`, background: `${layer.color}08`, opacity: mounted ? 1 : 0, transform: mounted ? "none" : "translateY(10px)", transition: `opacity 0.4s ${i * 0.08}s, transform 0.4s ${i * 0.08}s` }}>
                <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 14 }}>
                  <span style={{ color: layer.color, fontSize: 16 }}>{layer.icon}</span>
                  <span style={{ fontFamily: "monospace", fontSize: 11, color: layer.color, letterSpacing: "0.1em", textTransform: "uppercase" }}>{layer.layer}</span>
                  <span style={{ marginLeft: "auto", fontSize: 12, color: "rgba(240,237,230,0.35)", fontFamily: "monospace" }}>{layer.stack}</span>
                </div>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 6, marginBottom: 12 }}>
                  {layer.items.map((item, j) => (
                    <div key={j} style={{ display: "flex", alignItems: "flex-start", gap: 8, fontSize: 13, color: "rgba(240,237,230,0.65)" }}>
                      <span style={{ color: layer.color, marginTop: 1, flexShrink: 0 }}>·</span>
                      {item}
                    </div>
                  ))}
                </div>
                <div style={{ fontSize: 11, fontFamily: "monospace", color: "rgba(240,237,230,0.25)", borderTop: "1px solid rgba(240,237,230,0.06)", paddingTop: 10 }}>
                  Hosted on → {layer.host}
                </div>
              </div>
            ))}

            <div style={{ marginTop: 32, padding: 24, borderRadius: 12, border: "1px solid rgba(240,237,230,0.08)", background: "rgba(240,237,230,0.02)" }}>
              <p style={{ margin: "0 0 16px", fontFamily: "monospace", fontSize: 11, color: "rgba(240,237,230,0.4)", letterSpacing: "0.1em", textTransform: "uppercase" }}>Monetisation Plan</p>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
                {[
                  { plan: "Free", price: "$0", features: ["Up to 3 friends", "5 event suggestions/month", "Basic message drafts"] },
                  { plan: "Pro", price: "$12/mo", features: ["Unlimited friends", "Unlimited events", "AI message drafts", "WhatsApp/iMessage shortcuts"] },
                ].map((p, i) => (
                  <div key={i} style={{ padding: 16, borderRadius: 8, border: i === 1 ? "1px solid rgba(255,140,80,0.3)" : "1px solid rgba(240,237,230,0.08)", background: i === 1 ? "rgba(255,140,80,0.05)" : "transparent" }}>
                    <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 12 }}>
                      <span style={{ fontSize: 14, color: "#f0ede6" }}>{p.plan}</span>
                      <span style={{ fontSize: 14, color: i === 1 ? "#ffa050" : "rgba(240,237,230,0.5)", fontFamily: "monospace" }}>{p.price}</span>
                    </div>
                    {p.features.map((f, j) => (
                      <div key={j} style={{ fontSize: 12, color: "rgba(240,237,230,0.5)", marginBottom: 5, display: "flex", gap: 7 }}>
                        <span style={{ color: i === 1 ? "#ffa050" : "rgba(240,237,230,0.3)" }}>✓</span>{f}
                      </div>
                    ))}
                  </div>
                ))}
              </div>
              <p style={{ margin: "16px 0 0", fontSize: 12, color: "rgba(240,237,230,0.3)", fontFamily: "monospace" }}>
                Target: 50 paying users × $12 = $600/month ✓ — achievable within 3 months
              </p>
            </div>
          </div>
        )}

        {/* DASHBOARD VIEW */}
        {view === "dashboard" && (
          <div style={{ paddingTop: 40 }}>
            <div style={{ marginBottom: 32 }}>
              <h2 style={{ fontWeight: 400, fontSize: 18, margin: "0 0 4px", color: "#f0ede6" }}>Who needs your attention</h2>
              <p style={{ margin: 0, fontSize: 13, color: "rgba(240,237,230,0.35)", fontFamily: "monospace" }}>
                {overdueFriends.length} friends overdue for a catch-up
              </p>
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
              {friends.map((f, i) => {
                const u = urgencyColor(f.lastContact, f.frequency);
                return (
                  <div key={f.id} onClick={() => f.overdue && openFriend(f)}
                    style={{ padding: "18px 22px", borderRadius: 12, border: `1px solid ${f.overdue ? "rgba(240,237,230,0.1)" : "rgba(240,237,230,0.05)"}`, background: f.overdue ? u.bg : "rgba(240,237,230,0.02)", cursor: f.overdue ? "pointer" : "default", display: "flex", alignItems: "center", gap: 16, opacity: mounted ? 1 : 0, transform: mounted ? "none" : "translateY(8px)", transition: `opacity 0.4s ${i * 0.07}s, transform 0.4s ${i * 0.07}s, border-color 0.2s`, position: "relative" }}>
                    <div style={{ width: 44, height: 44, borderRadius: "50%", background: `${u.dot}22`, border: `1.5px solid ${u.dot}44`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 12, fontFamily: "monospace", color: u.dot, flexShrink: 0 }}>
                      {f.avatar}
                    </div>
                    <div style={{ flex: 1 }}>
                      <div style={{ fontSize: 15, marginBottom: 3, color: "#f0ede6" }}>{f.name}</div>
                      <div style={{ fontSize: 12, color: "rgba(240,237,230,0.4)", fontFamily: "monospace" }}>
                        {f.lastContact} days ago · every {f.frequency} days
                      </div>
                    </div>
                    <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                      <span style={{ fontSize: 11, fontFamily: "monospace", color: u.dot, padding: "3px 10px", borderRadius: 20, background: `${u.dot}15`, border: `1px solid ${u.dot}30` }}>
                        {u.label}
                      </span>
                      {f.overdue && <span style={{ color: "rgba(240,237,230,0.25)", fontSize: 16 }}>→</span>}
                    </div>
                  </div>
                );
              })}
            </div>

            <div style={{ marginTop: 40, padding: 20, borderRadius: 12, border: "1px dashed rgba(240,237,230,0.1)", display: "flex", alignItems: "center", gap: 14, cursor: "pointer" }}>
              <div style={{ width: 44, height: 44, borderRadius: "50%", border: "1.5px dashed rgba(240,237,230,0.2)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 20, color: "rgba(240,237,230,0.2)" }}>+</div>
              <span style={{ fontSize: 14, color: "rgba(240,237,230,0.3)", fontFamily: "monospace" }}>Add a friend to keep in touch with…</span>
            </div>
          </div>
        )}

        {/* FRIEND VIEW */}
        {view === "friend" && selectedFriend && (
          <div style={{ paddingTop: 36, opacity: mounted ? 1 : 0, transition: "opacity 0.3s" }}>
            <button onClick={back} style={{ background: "none", border: "none", color: "rgba(240,237,230,0.4)", cursor: "pointer", fontSize: 13, fontFamily: "monospace", padding: 0, marginBottom: 28, display: "flex", alignItems: "center", gap: 6 }}>
              ← back
            </button>

            <div style={{ display: "flex", alignItems: "center", gap: 16, marginBottom: 28 }}>
              <div style={{ width: 56, height: 56, borderRadius: "50%", background: "rgba(255,140,80,0.15)", border: "1.5px solid rgba(255,140,80,0.3)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 14, fontFamily: "monospace", color: "#ffa050" }}>
                {selectedFriend.avatar}
              </div>
              <div>
                <h2 style={{ margin: "0 0 4px", fontWeight: 400, fontSize: 20, color: "#f0ede6" }}>{selectedFriend.name}</h2>
                <p style={{ margin: 0, fontSize: 12, fontFamily: "monospace", color: "rgba(255,80,80,0.8)" }}>
                  {selectedFriend.lastContact} days since you last spoke
                </p>
              </div>
            </div>

            <div style={{ marginBottom: 28 }}>
              <p style={{ margin: "0 0 12px", fontSize: 11, fontFamily: "monospace", color: "rgba(240,237,230,0.35)", letterSpacing: "0.1em", textTransform: "uppercase" }}>Shared interests</p>
              <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
                {selectedFriend.interests.map(i => (
                  <span key={i} style={{ fontSize: 12, padding: "4px 12px", borderRadius: 20, border: "1px solid rgba(240,237,230,0.12)", color: "rgba(240,237,230,0.6)", fontFamily: "monospace" }}>{i}</span>
                ))}
              </div>
            </div>

            <div style={{ marginBottom: 28 }}>
              <p style={{ margin: "0 0 14px", fontSize: 11, fontFamily: "monospace", color: "rgba(240,237,230,0.35)", letterSpacing: "0.1em", textTransform: "uppercase" }}>Events near you this week</p>
              <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                {(events[selectedFriend.id] || []).map(ev => (
                  <div key={ev.id} onClick={() => setSelectedEvent(selectedEvent === ev.id ? null : ev.id)}
                    style={{ padding: "16px 20px", borderRadius: 10, border: `1px solid ${selectedEvent === ev.id ? "rgba(255,140,80,0.4)" : "rgba(240,237,230,0.09)"}`, background: selectedEvent === ev.id ? "rgba(255,140,80,0.08)" : "rgba(240,237,230,0.02)", cursor: "pointer", display: "flex", alignItems: "center", gap: 14, transition: "all 0.2s" }}>
                    <span style={{ fontSize: 24 }}>{ev.emoji}</span>
                    <div style={{ flex: 1 }}>
                      <div style={{ fontSize: 14, color: "#f0ede6", marginBottom: 3 }}>{ev.title}</div>
                      <div style={{ fontSize: 12, fontFamily: "monospace", color: "rgba(240,237,230,0.35)" }}>{ev.date} · {ev.type}</div>
                    </div>
                    <span style={{ fontSize: 12, fontFamily: "monospace", color: selectedEvent === ev.id ? "#ffa050" : "rgba(240,237,230,0.25)", transition: "color 0.2s" }}>
                      {selectedEvent === ev.id ? "selected ✓" : "pick →"}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {selectedEvent && draft && (
              <div style={{ padding: 24, borderRadius: 12, border: "1px solid rgba(255,140,80,0.25)", background: "rgba(255,140,80,0.05)" }}>
                <p style={{ margin: "0 0 14px", fontSize: 11, fontFamily: "monospace", color: "rgba(255,140,80,0.7)", letterSpacing: "0.1em", textTransform: "uppercase" }}>✦ AI-drafted invite</p>
                <p style={{ margin: "0 0 20px", fontSize: 14, lineHeight: 1.7, color: "rgba(240,237,230,0.85)" }}>{draft}</p>
                <div style={{ display: "flex", gap: 10 }}>
                  <button onClick={copyMsg} style={{ padding: "10px 20px", borderRadius: 8, background: copied ? "rgba(80,200,120,0.2)" : "rgba(255,140,80,0.2)", border: `1px solid ${copied ? "rgba(80,200,120,0.4)" : "rgba(255,140,80,0.4)"}`, color: copied ? "#50c878" : "#ffa050", fontSize: 13, cursor: "pointer", fontFamily: "monospace", transition: "all 0.2s", flex: 1 }}>
                    {copied ? "✓ Copied!" : "Copy message"}
                  </button>
                  <button style={{ padding: "10px 20px", borderRadius: 8, background: "transparent", border: "1px solid rgba(240,237,230,0.1)", color: "rgba(240,237,230,0.4)", fontSize: 13, cursor: "pointer", fontFamily: "monospace" }}>
                    Regenerate
                  </button>
                </div>
              </div>
            )}

            {!selectedEvent && (
              <p style={{ fontSize: 12, fontFamily: "monospace", color: "rgba(240,237,230,0.25)", textAlign: "center", marginTop: 8 }}>
                ↑ Pick an event above to generate your invite message
              </p>
            )}
          </div>
        )}
      </div>

      <style>{`
        * { box-sizing: border-box; }
        button:hover { opacity: 0.85; }
      `}</style>
    </div>
  );
}
