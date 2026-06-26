// src/components/ui.jsx  — reusable Shadcn-style components
import React from 'react';

export function Card({ children, aosDelay = 0, className = '' }) {
  return (
    <div
      className={`card-block ${className}`}
      data-aos="fade-up"
      data-aos-delay={aosDelay}
      data-aos-duration="500"
    >
      {children}
    </div>
  );
}

export function CardTitle({ children }) {
  return (
    <div style={{
      display: 'flex', alignItems: 'center', gap: 10, marginBottom: 16,
      fontFamily: "'Cormorant Garamond', serif",
      fontSize: 'clamp(15px,3.5vw,19px)', fontWeight: 400,
      color: 'var(--beige)', letterSpacing: 1,
    }}>
      <span style={{
        width: 6, height: 6, borderRadius: '50%',
        background: 'var(--gold)', flexShrink: 0, display: 'inline-block',
      }} />
      {children}
    </div>
  );
}

export function TodoRow({ item, onChange, onToggle, placeholder = 'Yozing...' }) {
  return (
    <div style={{
      display: 'flex', alignItems: 'center', gap: 12,
      padding: '9px 0', borderBottom: '1px solid var(--border)',
    }}>
      <div
        className={`chk-box ${item.done ? 'done' : ''}`}
        onClick={onToggle}
      >
        {item.done && '✓'}
      </div>
      <input
        value={item.text}
        onChange={e => onChange(e.target.value)}
        placeholder={placeholder}
        style={{
          flex: 1, background: 'transparent', border: 'none',
          color: item.done ? 'var(--text-dim)' : 'var(--beige)',
          fontSize: 13.5, fontWeight: 300, letterSpacing: 0.2,
          textDecoration: item.done ? 'line-through' : 'none',
        }}
      />
    </div>
  );
}

export function AddBtn({ onClick, label = '+ Qo\'shish' }) {
  return (
    <button className="add-btn" onClick={onClick}>
      {label}
    </button>
  );
}

export function MoodRow({ moods, selected, onPick }) {
  return (
    <div style={{ display: 'flex', gap: 6 }}>
      {moods.map((m, i) => (
        <div
          key={i}
          className={`mood-dot ${selected === i ? 'selected' : ''}`}
          onClick={() => onPick(i)}
        >
          {m}
        </div>
      ))}
    </div>
  );
}

export function PageHeader({ children, right }) {
  return (
    <div
      data-aos="fade-right"
      data-aos-duration="500"
      style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 20 }}
    >
      <div style={{
        fontFamily: "'Cormorant Garamond', serif",
        fontSize: 'clamp(20px,5vw,26px)',
        fontStyle: 'italic', fontWeight: 300, color: 'var(--beige)',
      }}>
        {children}
      </div>
      <div style={{ flex: 1, height: 1, background: 'var(--border)' }} />
      {right && (
        <div style={{ fontSize: 12, color: 'var(--text-dim)' }}>{right}</div>
      )}
    </div>
  );
}
