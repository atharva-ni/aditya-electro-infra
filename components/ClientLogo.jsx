import React from "react";

/**
 * ClientLogo component.
 * Renders the client's image logo if provided in `logo`.
 * Otherwise renders a crisp, vector corporate logo mark tailored for each client.
 */
export default function ClientLogo({ client, className = "h-8 max-w-[160px]" }) {
  if (client.logo) {
    return (
      <img
        src={client.logo}
        alt={`${client.name} logo`}
        className={`${className} object-contain`}
      />
    );
  }

  // Pre-configured vector logos for major clients
  switch (client.id) {
    case 1: // Krivi Energy, Mumbai
      return (
        <svg viewBox="0 0 170 36" className={className} aria-label="Krivi Energy" fill="none">
          <circle cx="16" cy="18" r="13" stroke="#2563eb" strokeWidth="2.5" />
          <path d="M16 8v5M16 23v5M6 18h5M21 18h5M9 11l3.5 3.5M19.5 21.5L23 25M9 25l3.5-3.5M19.5 14.5L23 11" stroke="#2563eb" strokeWidth="2" strokeLinecap="round" />
          <circle cx="16" cy="18" r="4" fill="#f59e0b" />
          <text x="36" y="19" fill="#0f172a" fontFamily="system-ui, sans-serif" fontSize="13" fontWeight="700" letterSpacing="0.05em">KRIVI ENERGY</text>
          <text x="36" y="29" fill="#64748b" fontFamily="system-ui, sans-serif" fontSize="8.5" fontWeight="500" letterSpacing="0.08em">SOLAR POWER</text>
        </svg>
      );

    case 2: // Hysolwin Green Power Solutions LLP, Pune
      return (
        <svg viewBox="0 0 180 36" className={className} aria-label="Hysolwin Green Power" fill="none">
          <path d="M7 25C7 15 15 8 24 8c0 10-8 17-17 17Z" fill="#16a34a" fillOpacity="0.85" />
          <path d="M11 25c4-7 10-10 16-12" stroke="#22c55e" strokeWidth="2" strokeLinecap="round" />
          <circle cx="10" cy="12" r="3.5" fill="#f59e0b" />
          <text x="36" y="19" fill="#0f172a" fontFamily="system-ui, sans-serif" fontSize="13" fontWeight="700" letterSpacing="0.03em">HYSOLWIN</text>
          <text x="36" y="29" fill="#16a34a" fontFamily="system-ui, sans-serif" fontSize="8" fontWeight="600" letterSpacing="0.06em">GREEN POWER LLP</text>
        </svg>
      );

    case 3: // Tejashree Electricals, Pune
      return (
        <svg viewBox="0 0 180 36" className={className} aria-label="Tejashree Electricals" fill="none">
          <rect x="3" y="6" width="24" height="24" rx="5" fill="#1e293b" />
          <path d="M16 8l-6 11h6l-2 9 8-12h-6l2-8z" fill="#f59e0b" />
          <text x="35" y="19" fill="#0f172a" fontFamily="system-ui, sans-serif" fontSize="13" fontWeight="700" letterSpacing="0.03em">TEJASHREE</text>
          <text x="35" y="29" fill="#64748b" fontFamily="system-ui, sans-serif" fontSize="8" fontWeight="600" letterSpacing="0.06em">ELECTRICALS</text>
        </svg>
      );

    case 4: // Hyworth, Mulund, Mumbai
      return (
        <svg viewBox="0 0 165 36" className={className} aria-label="Hyworth" fill="none">
          <path d="M6 28V9l8-4 8 4v19H6Z" stroke="#0f172a" strokeWidth="2" fill="none" />
          <path d="M10 15h4M16 15h2M10 20h4M16 20h2M10 25h4M16 25h2" stroke="#2563eb" strokeWidth="1.8" strokeLinecap="round" />
          <text x="32" y="20" fill="#0f172a" fontFamily="system-ui, sans-serif" fontSize="14" fontWeight="800" letterSpacing="0.06em">HYWORTH</text>
          <text x="32" y="29" fill="#64748b" fontFamily="system-ui, sans-serif" fontSize="7.5" fontWeight="600" letterSpacing="0.12em">INFRA & REALTY</text>
        </svg>
      );

    case 5: // Aavada Electro Ltd.
      return (
        <svg viewBox="0 0 165 36" className={className} aria-label="Aavada Electro" fill="none">
          <path d="M15 6L5 26h20L15 6Z" stroke="#2563eb" strokeWidth="2.5" strokeLinejoin="round" fill="none" />
          <circle cx="15" cy="19" r="2.5" fill="#2563eb" />
          <text x="32" y="19" fill="#0f172a" fontFamily="system-ui, sans-serif" fontSize="13" fontWeight="700" letterSpacing="0.05em">AAVADA</text>
          <text x="32" y="29" fill="#64748b" fontFamily="system-ui, sans-serif" fontSize="8" fontWeight="600" letterSpacing="0.08em">ELECTRO LTD.</text>
        </svg>
      );

    case 6: // Suninfra Energies Limited
      return (
        <svg viewBox="0 0 175 36" className={className} aria-label="Suninfra Energies" fill="none">
          <path d="M4 23a13 13 0 0 1 24 0H4Z" fill="#f59e0b" />
          <circle cx="16" cy="18" r="4.5" fill="#ffffff" />
          <path d="M16 5v3M8 8l2 2M24 8l-2 2" stroke="#f59e0b" strokeWidth="2" strokeLinecap="round" />
          <text x="35" y="19" fill="#0f172a" fontFamily="system-ui, sans-serif" fontSize="13" fontWeight="700" letterSpacing="0.04em">SUNINFRA</text>
          <text x="35" y="29" fill="#64748b" fontFamily="system-ui, sans-serif" fontSize="8" fontWeight="500" letterSpacing="0.06em">ENERGIES LTD.</text>
        </svg>
      );

    case 7: // B.U. Bhandari
      return (
        <svg viewBox="0 0 180 36" className={className} aria-label="B.U. Bhandari" fill="none">
          <rect x="4" y="6" width="23" height="23" rx="4" stroke="#0f172a" strokeWidth="2" fill="none" />
          <text x="8" y="22" fill="#0f172a" fontFamily="system-ui, sans-serif" fontSize="11" fontWeight="800">BU</text>
          <text x="34" y="19" fill="#0f172a" fontFamily="system-ui, sans-serif" fontSize="13" fontWeight="700" letterSpacing="0.02em">B.U. BHANDARI</text>
          <text x="34" y="29" fill="#64748b" fontFamily="system-ui, sans-serif" fontSize="8" fontWeight="500" letterSpacing="0.06em">GROUP</text>
        </svg>
      );

    default:
      return (
        <div className="flex items-center gap-2">
          <div className="flex h-8 w-8 items-center justify-center bg-paper-2 text-xs font-semibold text-ink-2">
            {client.name.slice(0, 2).toUpperCase()}
          </div>
          <span className="t-body-sm font-medium text-ink">{client.name}</span>
        </div>
      );
  }
}
