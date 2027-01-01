import { BrandMark } from '../components/BrandMark';
import type { Company } from '../App';

export function Footer({ company }: { company: Company }) {
  return (
    <footer className="py-12">
      <div className="wrap flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
        <BrandMark className="h-10 w-auto self-start sm:h-12" />
        <p className="text-sm leading-relaxed text-muted sm:text-right">
          {company.street}, {company.zip} {company.city}
          <br />© {new Date().getFullYear()} {company.fullName}
        </p>
      </div>
    </footer>
  );
}
