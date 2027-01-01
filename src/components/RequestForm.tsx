import { useState } from 'react';
import { company, jobs } from '../data';

const digits = company.phone.replace(/\D/g, '');

/** Formularz układa wiadomość i otwiera ją w SMS-ach albo w poczcie. Nic nie zapisuje na serwerze. */
export function RequestForm() {
  const [job, setJob] = useState(jobs[0]);
  const [details, setDetails] = useState('');
  const [town, setTown] = useState('');
  const [copied, setCopied] = useState(false);

  const message = [
    `Dzień dobry, chodzi o ${job.inText}.`,
    details.trim(),
    town.trim() && `Miejscowość: ${town.trim()}.`,
    'Proszę o kontakt.',
  ]
    .filter(Boolean)
    .join(' ');
  const body = encodeURIComponent(message);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(message);
      setCopied(true);
    } catch {
      setCopied(false);
    }
  };

  return (
    <form className="border border-[#CBD2DA] bg-white p-5 sm:p-9" onSubmit={(e) => e.preventDefault()} onChange={() => setCopied(false)}>
      <fieldset>
        <legend className="font-semibold">Co trzeba zamontować?</legend>
        <div className="mt-1 grid grid-cols-1 gap-x-4 min-[420px]:grid-cols-2 sm:grid-cols-3">
          {jobs.map((j) => (
            <label key={j.label} className="flex min-h-11 cursor-pointer items-center gap-2.5">
              <input type="radio" name="job" className="h-5 w-5 shrink-0 accent-navy" checked={job === j} onChange={() => setJob(j)} />
              {j.label}
            </label>
          ))}
        </div>
      </fieldset>

      <label className="mt-5 block font-semibold">
        Opisz krótko
        <textarea
          className="field font-normal"
          rows={4}
          value={details}
          onChange={(e) => setDetails(e.target.value)}
          placeholder="np. Pięć par drzwi w mieszkaniu na trzecim piętrze, stare do wyrzucenia."
        />
      </label>

      <label className="mt-5 block font-semibold sm:max-w-xs">
        Miejscowość
        <input className="field font-normal" value={town} onChange={(e) => setTown(e.target.value)} placeholder="np. Kobyłka" />
      </label>

      <div className="mt-6 border-t border-line pt-5">
        <p className="text-[15px] text-muted">Wiadomość, którą wyślesz:</p>
        <p className="mt-1 break-words" aria-live="polite">
          {message}
        </p>
        <div className="mt-5 flex flex-wrap items-center gap-3">
          {digits && (
            <a className="btn-navy" href={`sms:+48${digits}?&body=${body}`}>
              Wyślij SMS
            </a>
          )}
          {company.email && (
            <a className="btn-navy" href={`mailto:${company.email}?subject=${encodeURIComponent(`Zapytanie: ${job.label}`)}&body=${body}`}>
              Wyślij mailem
            </a>
          )}
          <button type="button" className="btn border border-navy text-navy hover:bg-pale" onClick={copy}>
            {copied ? 'Skopiowane' : 'Skopiuj treść'}
          </button>
        </div>
        <p className="mt-4 text-[15px] text-muted">Zdjęcia dołącz już w samej wiadomości, mogą być prosto z telefonu.</p>
      </div>
    </form>
  );
}
