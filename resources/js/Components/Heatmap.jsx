import React, { useState, useEffect, useRef, useCallback } from 'react';

const MONTHS = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
const DAYS = ['Sun','Mon','Tue','Wed','Thu','Fri','Sat'];

const PALETTE = [
  { bg: '#161b22', border: '#21262d' },
  { bg: '#0e4429', border: '#196c2e' },
  { bg: '#006d32', border: '#2ea043' },
  { bg: '#26a641', border: '#3ecf5e' },
  { bg: '#39d353', border: '#56e86a' },
];

const CELL = 13;
const GAP = 3;
const STEP = CELL + GAP;
const DAY_COL_W = 26;

export default function Heatmap({ data = [], title = 'Activity' }) {
  const [tooltip, setTooltip] = useState(null);
  const [ready, setReady] = useState(false);
  const containerRef = useRef(null);

  useEffect(() => {
    const t = setTimeout(() => setReady(true), 80);
    return () => clearTimeout(t);
  }, []);

  const dataMap = {};
  (data || []).forEach(({ date, count }) => { dataMap[date] = count; });

  const today = new Date();
  const days = [];
  for (let i = 364; i >= 0; i--) {
    const d = new Date(today);
    d.setDate(d.getDate() - i);
    const s = d.toISOString().split('T')[0];
    days.push({ date: s, count: dataMap[s] || 0, dow: d.getDay(), month: d.getMonth(), dom: d.getDate() });
  }

  const weeks = [];
  let wk = [];
  days.forEach((day, i) => {
    wk.push(day);
    if (day.dow === 6 || i === days.length - 1) { weeks.push(wk); wk = []; }
  });

  const seen = new Set();
  const monthLabels = [];
  weeks.forEach((w, wi) => {
    const m = w[0].month;
    if (!seen.has(m)) { seen.add(m); monthLabels.push({ wi, label: MONTHS[m] }); }
  });

  const total = days.reduce((s, d) => s + d.count, 0);
  const maxCount = Math.max(...days.map(d => d.count), 1);

  let streak = 0, best = 0, tmp = 0;
  for (let i = days.length - 1; i >= 0; i--) {
    if (days[i].count > 0) streak++;
    else break;
  }
  days.forEach(d => {
    if (d.count > 0) { tmp++; if (tmp > best) best = tmp; } else tmp = 0;
  });

  const level = (c) => c === 0 ? 0 : c <= 2 ? 1 : c <= 5 ? 2 : c <= 9 ? 3 : 4;

  const onEnter = useCallback((e, day) => {
    if (!containerRef.current) return;
    const cr = containerRef.current.getBoundingClientRect();
    const er = e.currentTarget.getBoundingClientRect();
    setTooltip({
      day,
      x: Math.min(
        Math.max(er.left - cr.left + er.width / 2, 80),
        cr.width - 80
      ),
      y: er.top - cr.top,
    });
  }, []);

  const formatDate = (s) => new Date(s + 'T00:00:00').toLocaleDateString('en-US', {
    weekday: 'long', month: 'long', day: 'numeric', year: 'numeric',
  });

  return (
    <>
      <style>{`
        @keyframes hm-pop {
          0%   { opacity: 0; transform: scale(0.25) rotate(-12deg); }
          65%  { transform: scale(1.18) rotate(2deg); }
          100% { opacity: 1; transform: scale(1) rotate(0deg); }
        }
        @keyframes hm-breathe {
          0%, 100% { box-shadow: 0 0 0 0 rgba(57, 211, 83, 0); }
          50%       { box-shadow: 0 0 6px 2px rgba(57, 211, 83, 0.4); }
        }
        @keyframes hm-tip {
          from { opacity: 0; transform: translateX(-50%) translateY(6px) scale(0.92); }
          to   { opacity: 1; transform: translateX(-50%) translateY(0)   scale(1); }
        }
        @keyframes hm-bar {
          from { width: 0; }
        }
        .hm-cell {
          cursor: pointer;
          transition: transform 0.13s cubic-bezier(0.34, 1.56, 0.64, 1),
                      filter 0.13s ease;
        }
        .hm-cell:hover {
          transform: scale(2.3) !important;
          filter: brightness(1.35) saturate(1.2);
          z-index: 50;
        }
        .hm-glow-4 { animation: hm-breathe 2.2s ease-in-out infinite; }
        .hm-glow-3 { animation: hm-breathe 3s   ease-in-out infinite 0.6s; }
      `}</style>

      <div
        ref={containerRef}
        style={{
          background: '#0d1117',
          border: '1px solid #21262d',
          borderRadius: '14px',
          padding: '22px 24px 18px',
          fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
          color: '#c9d1d9',
          position: 'relative',
        }}
      >
        {/* Subtle ambient */}
        <div style={{
          position: 'absolute', inset: 0, borderRadius: 14, pointerEvents: 'none',
          background: 'radial-gradient(ellipse 55% 35% at 25% 115%, rgba(39,211,83,0.07) 0%, transparent 70%)',
        }} />

        {/* ── Header ── */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 18 }}>
          <div>
            <h3 style={{ margin: 0, fontSize: 15, fontWeight: 600, color: '#f0f6fc', letterSpacing: '-0.01em' }}>{title}</h3>
            <p style={{ margin: '3px 0 0', fontSize: 12, color: '#484f58' }}>
              {total.toLocaleString()} contributions an l'année passée
            </p>
          </div>
          <div style={{ display: 'flex', gap: 20 }}>
            {[['Total', total.toLocaleString()], ['Streak', streak], ['Best', best]].map(([lbl, val]) => (
              <div key={lbl} style={{ textAlign: 'right' }}>
                <div style={{ fontSize: 20, fontWeight: 700, color: '#39d353', lineHeight: 1 }}>{val}</div>
                <div style={{ fontSize: 10, color: '#484f58', marginTop: 2, textTransform: 'uppercase', letterSpacing: '0.07em' }}>{lbl}</div>
              </div>
            ))}
          </div>
        </div>

        {/* ── Month labels ── */}
        <div style={{ position: 'relative', height: 14, marginLeft: DAY_COL_W, marginBottom: 3 }}>
          {monthLabels.map(({ wi, label }) => (
            <span key={wi} style={{
              position: 'absolute', left: wi * STEP,
              fontSize: 10, color: '#484f58', userSelect: 'none',
            }}>{label}</span>
          ))}
        </div>

        {/* ── Grid ── */}
        <div style={{ display: 'flex', gap: GAP }}>

          {/* Day labels */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: GAP, width: DAY_COL_W - GAP, flexShrink: 0 }}>
            {[0,1,2,3,4,5,6].map(i => (
              <div key={i} style={{
                height: CELL, fontSize: 9, color: '#484f58',
                display: 'flex', alignItems: 'center', justifyContent: 'flex-end',
              }}>
                {i % 2 === 1 ? DAYS[i].slice(0, 3) : ''}
              </div>
            ))}
          </div>

          {/* Weeks */}
          <div style={{ display: 'flex', gap: GAP, overflowX: 'auto' }}>
            {weeks.map((week, wi) => (
              <div key={wi} style={{ display: 'flex', flexDirection: 'column', gap: GAP, flexShrink: 0 }}>
                {wi === 0 && Array.from({ length: week[0].dow }).map((_, pi) => (
                  <div key={pi} style={{ width: CELL, height: CELL }} />
                ))}
                {week.map((day, di) => {
                  const lv = level(day.count);
                  const pal = PALETTE[lv];
                  const idx = wi * 7 + di;
                  return (
                    <div
                      key={di}
                      className={`hm-cell${lv === 4 ? ' hm-glow-4' : lv === 3 ? ' hm-glow-3' : ''}`}
                      onMouseEnter={(e) => onEnter(e, day)}
                      onMouseLeave={() => setTooltip(null)}
                      style={{
                        width: CELL, height: CELL,
                        borderRadius: 2,
                        backgroundColor: pal.bg,
                        border: `1px solid ${pal.border}`,
                        animation: ready
                          ? `hm-pop 0.38s cubic-bezier(0.34,1.56,0.64,1) ${idx * 1.4}ms both`
                          : 'none',
                      }}
                    />
                  );
                })}
              </div>
            ))}
          </div>
        </div>

        {/* ── Tooltip ── */}
        {tooltip && (
          <div style={{
            position: 'absolute',
            left: tooltip.x,
            top: tooltip.y - 92,
            transform: 'translateX(-50%)',
            background: '#161b22',
            border: '1px solid #30363d',
            borderRadius: 8,
            padding: '9px 13px 10px',
            minWidth: 170,
            pointerEvents: 'none',
            zIndex: 200,
            animation: 'hm-tip 0.13s ease forwards',
            boxShadow: '0 20px 40px rgba(0,0,0,0.65)',
          }}>
            {/* Count */}
            <div style={{
              fontSize: 14, fontWeight: 600, lineHeight: 1.2,
              color: tooltip.day.count > 0 ? '#39d353' : '#484f58',
              marginBottom: 3,
            }}>
              {tooltip.day.count === 0
                ? 'Pas de contributions'
                : `${tooltip.day.count} contribution${tooltip.day.count !== 1 ? 's' : ''}`}
            </div>

            {/* Date */}
            <div style={{ fontSize: 11, color: '#8b949e', marginBottom: tooltip.day.count > 0 ? 8 : 0 }}>
              {formatDate(tooltip.day.date)}
            </div>

            {/* Activity bar */}
            {tooltip.day.count > 0 && (
              <div>
                <div style={{
                  height: 4, borderRadius: 2,
                  background: '#21262d', overflow: 'hidden',
                }}>
                  <div style={{
                    height: '100%',
                    width: `${Math.round((tooltip.day.count / maxCount) * 100)}%`,
                    background: 'linear-gradient(90deg, #26a641, #39d353)',
                    borderRadius: 2,
                    animation: 'hm-bar 0.4s ease forwards',
                  }} />
                </div>
                <div style={{ fontSize: 10, color: '#484f58', marginTop: 3 }}>
                  {Math.round((tooltip.day.count / maxCount) * 100)}% of peak ({maxCount})
                </div>
              </div>
            )}

            {/* Arrow border */}
            <div style={{
              position: 'absolute', bottom: -5, left: '50%',
              transform: 'translateX(-50%)',
              width: 0, height: 0,
              borderLeft: '5px solid transparent',
              borderRight: '5px solid transparent',
              borderTop: '5px solid #30363d',
            }} />
            {/* Arrow fill */}
            <div style={{
              position: 'absolute', bottom: -4, left: '50%',
              transform: 'translateX(-50%)',
              width: 0, height: 0,
              borderLeft: '4px solid transparent',
              borderRight: '4px solid transparent',
              borderTop: '4px solid #161b22',
            }} />
          </div>
        )}

        {/* ── Legend ── */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 5, marginTop: 10, justifyContent: 'flex-end' }}>
          <span style={{ fontSize: 10, color: '#484f58' }}>Moins</span>
          {PALETTE.map((pal, i) => (
            <div key={i} style={{
              width: 11, height: 11, borderRadius: 2,
              backgroundColor: pal.bg,
              border: `1px solid ${pal.border}`,
            }} />
          ))}
          <span style={{ fontSize: 10, color: '#484f58' }}>Plus</span>
        </div>
      </div>
    </>
  );
}