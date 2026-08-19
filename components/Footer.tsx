import { company } from '@/data/company';

export default function Footer() {
  return (
    <footer className="border-t border-line dark:border-[#2D2A24]">
      <div className="max-w-6xl mx-auto px-8 py-10 flex flex-col sm:flex-row justify-between gap-3 text-muted dark:text-[#9A907E] text-sm">
        <div>© {new Date().getFullYear()} {company.legalName}</div>
        <div>{company.city} · {company.phone}</div>
      </div>
    </footer>
  );
}
