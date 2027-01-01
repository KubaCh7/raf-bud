import { useRef, useState, type ChangeEvent, type FormEvent } from 'react';
import { company } from '../data';
import { ACCEPT, MAX_BYTES, MAX_FILES, shrink, size } from '../files';
import { findAddresses, findPlaces, type Address, type Place } from '../places';
import { Suggest } from './Suggest';

const digits = company.phone.replace(/\D/g, '');

export function RequestForm() {
  const [job, setJob] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [town, setTown] = useState('');
  const [place, setPlace] = useState<Place>();
  const [address, setAddress] = useState('');
  const [noAddress, setNoAddress] = useState(false);
  const [files, setFiles] = useState<File[]>([]);
  const [fileError, setFileError] = useState('');
  const [adding, setAdding] = useState(false);
  const [state, setState] = useState<'idle' | 'sending' | 'sent' | 'failed'>('idle');
  const [problem, setProblem] = useState('');
  const picker = useRef<HTMLInputElement>(null);

  const addFiles = async (e: ChangeEvent<HTMLInputElement>) => {
    const picked = [...(e.target.files ?? [])];
    e.target.value = '';
    if (!picked.length) return;
    setAdding(true);
    const allowed = picked.filter((f) => f.type.startsWith('image/') || f.type === 'application/pdf');
    const next = [...files];
    let error = allowed.length < picked.length ? 'Można dodać tylko zdjęcia i PDF.' : '';
    for (const file of allowed) {
      if (next.length >= MAX_FILES) {
        error = `Można dodać najwyżej ${MAX_FILES} plików.`;
        break;
      }
      const ready = await shrink(file);
      if (next.reduce((sum, f) => sum + f.size, ready.size) > MAX_BYTES) {
        error = `Plik ${file.name} już się nie mieści. Razem może być do 4 MB.`;
        continue;
      }
      next.push(ready);
    }
    setFiles(next);
    setFileError(error);
    setAdding(false);
  };

  const submit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    files.forEach((f) => data.append('files', f, f.name));
    setState('sending');
    try {
      const response = await fetch('/api/zapytanie', { method: 'POST', body: data });
      if (response.ok) return setState('sent');
      const answer = await response.json().catch(() => null);
      setProblem(response.status === 429 ? 'Za dużo zapytań naraz. Spróbuj za kilka minut.' : (answer?.error ?? 'Nie udało się wysłać.'));
      setState('failed');
    } catch {
      setProblem('Nie udało się wysłać.');
      setState('failed');
    }
  };

  if (state === 'sent') {
    return (
      <div className="border border-[#CBD2DA] bg-white p-5 sm:p-9" role="status">
        <h3 className="text-xl font-semibold">Wysłane, dziękuję</h3>
        <p className="mt-2">Odezwę się pod numer {phone}.</p>
        <button
          type="button"
          className="link mt-4 min-h-11"
          onClick={() => {
            setJob('');
            setFiles([]);
            setState('idle');
          }}
        >
          Wyślij kolejne zapytanie
        </button>
      </div>
    );
  }

  const sms = `sms:+48${digits}?&body=${encodeURIComponent(
    `Dzień dobry. ${job.trim()} Adres: ${town.trim()}${noAddress ? '' : `, ${address.trim()}`}. Telefon: ${phone.trim()}.`,
  )}`;

  return (
    <form className="relative border border-[#CBD2DA] bg-white p-5 sm:p-9" onSubmit={submit}>
      <label className="block font-semibold">
        Co trzeba zamontować?
        <textarea
          name="job"
          required
          maxLength={3000}
          rows={5}
          className="field font-normal"
          value={job}
          onChange={(e) => setJob(e.target.value)}
          placeholder="np. Pięć par drzwi w mieszkaniu na trzecim piętrze, stare do wyrzucenia. Nowe mam wybrane, ale jeszcze nie kupione."
        />
      </label>

      <div className="mt-5">
        <p className="font-semibold" id="files-label">
          Zdjęcia lub pliki
        </p>
        <p className="text-[15px] text-muted">Zdjęcie miejsca, projekt albo oferta ze sklepu. Do {MAX_FILES} plików, zdjęcia i PDF.</p>
        <input ref={picker} type="file" multiple accept={ACCEPT} className="sr-only" tabIndex={-1} aria-labelledby="files-label" onChange={addFiles} />
        <button type="button" className="btn mt-2.5 border border-navy text-navy hover:bg-pale" disabled={adding} onClick={() => picker.current?.click()}>
          {adding ? 'Przygotowuję...' : files.length ? 'Dodaj kolejne' : 'Prześlij pliki'}
        </button>
        {files.length > 0 && (
          <ul className="mt-3 divide-y divide-line border-y border-line">
            {files.map((f, i) => (
              <li key={`${f.name}-${i}`} className="flex items-center justify-between gap-4">
                <span className="min-w-0 truncate">{f.name}</span>
                <span className="flex shrink-0 items-center gap-4 text-[15px] text-muted">
                  {size(f.size)}
                  <button
                    type="button"
                    className="link min-h-11"
                    aria-label={`Usuń plik ${f.name}`}
                    onClick={() => {
                      setFiles(files.filter((_, n) => n !== i));
                      setFileError('');
                    }}
                  >
                    Usuń
                  </button>
                </span>
              </li>
            ))}
          </ul>
        )}
        <p role="alert" className="text-[15px] font-medium text-[#A3261B] [&:not(:empty)]:mt-2">
          {fileError}
        </p>
      </div>

      <div className="mt-5 grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="town" className="font-semibold">
            Miejscowość
          </label>
          <Suggest<Place>
            id="town"
            name="town"
            required
            maxLength={100}
            className="field"
            placeholder="np. Kobyłka"
            value={town}
            onChange={(v) => {
              setTown(v);
              setPlace(undefined);
            }}
            search={(text) => findPlaces(text)}
            onPick={(p) => {
              setTown(p[0]);
              setPlace(p);
            }}
            render={([name, region]) => (
              <>
                {name} <span className="text-[15px] text-muted">{region}</span>
              </>
            )}
          />
          {place && <input type="hidden" name="region" value={place[1]} />}
        </div>
        <div>
          <label htmlFor="address" className="font-semibold">
            Dokładny adres
          </label>
          <Suggest<Address>
            id="address"
            name="address"
            required={!noAddress}
            disabled={noAddress}
            maxLength={200}
            className="field disabled:border-line disabled:bg-pale disabled:text-muted"
            placeholder={noAddress ? '' : 'ulica, numer domu i mieszkania'}
            value={noAddress ? '' : address}
            onChange={setAddress}
            minLength={3}
            delay={300}
            search={(text, signal) => (town.trim() ? findAddresses(text, town, place, signal) : Promise.resolve([]))}
            onPick={(a) => setAddress(a.street ? `${a.text} ` : a.text)}
            render={(a) => a.text}
            source="Adresy © OpenStreetMap"
          />
        </div>
      </div>
      <label className="mt-2 flex min-h-11 cursor-pointer items-center gap-2.5">
        <input type="checkbox" name="noAddress" value="tak" className="h-5 w-5 shrink-0 accent-navy" checked={noAddress} onChange={(e) => setNoAddress(e.target.checked)} />
        Nie mogę teraz podać dokładnego adresu
      </label>

      <div className="mt-3 grid gap-5 sm:grid-cols-2">
        <label className="block font-semibold">
          Twój telefon
          <input
            name="phone"
            type="tel"
            required
            maxLength={40}
            pattern="(\D*\d){9,}\D*"
            title="Numer telefonu, co najmniej 9 cyfr"
            autoComplete="tel"
            className="field font-normal"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
          />
        </label>
        <label className="block font-semibold">
          Twój e-mail <span className="font-normal text-muted">(nieobowiązkowo)</span>
          <input name="email" type="email" maxLength={120} autoComplete="email" className="field font-normal" value={email} onChange={(e) => setEmail(e.target.value)} />
        </label>
      </div>

      <div className="absolute -left-[9999px]" aria-hidden="true">
        <label>
          Zostaw puste
          <input name="www" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      <button type="submit" className="btn-navy mt-7 disabled:opacity-60" disabled={state === 'sending' || adding}>
        {state === 'sending' ? 'Wysyłam...' : 'Wyślij zapytanie'}
      </button>

      <div role="alert">
        {state === 'failed' && (
          <p className="mt-4 border border-[#A3261B] p-4">
            {problem} To, co wpisałeś, dalej tu jest, więc możesz spróbować jeszcze raz.
            {digits && (
              <>
                {' '}
                Możesz też{' '}
                <a className="link" href={sms}>
                  wysłać to SMS-em
                </a>{' '}
                albo zadzwonić:{' '}
                <a className="link whitespace-nowrap" href={`tel:+48${digits}`}>
                  {company.phone}
                </a>
                .
              </>
            )}
          </p>
        )}
      </div>

      <p className="mt-4 text-[15px] text-muted">Dane i zdjęcia trafiają mailem do firmy Raf-Bud i służą tylko do odpowiedzi na to zapytanie.</p>
    </form>
  );
}
