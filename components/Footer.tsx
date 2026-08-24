import { company } from '@/data/company';

export default function Footer() {
  return (
    <footer className="border-t border-line dark:border-[#2D2A24]">
      <div className="max-w-6xl mx-auto px-8 py-10 flex flex-col sm:flex-row justify-between items-center gap-3 text-muted dark:text-[#9A907E] text-sm">
        <div>© {new Date().getFullYear()} {company.legalName}</div>
        <div className="flex items-center gap-4">
          <span>{company.city} · {company.phone}</span>
          <a 
            href={company.social.instagram} 
            target="_blank" 
            rel="noopener noreferrer" 
            className="flex items-center gap-2 px-5 py-2.5 rounded-full text-white font-semibold text-xs shadow-lg hover:scale-105 active:scale-95 transition-all"
            style={{ background: 'linear-gradient(45deg, #f09433 0%, #e6683c 25%, #dc2743 50%, #cc2366 75%, #bc1888 100%)' }}
          >
            <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
              <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
              <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
            </svg>
            Follow Us
          </a>
        </div>
      </div>
    </footer>
  );
}
