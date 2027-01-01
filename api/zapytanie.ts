import nodemailer from 'nodemailer';
import { foreign, ip, kind, safeName, tooMany } from './_ochrona.js';

// Zmienne ustawiane w Vercelu (Settings > Environment Variables):
//   GMAIL_USER          konto Gmail, z którego wychodzi mail
//   GMAIL_APP_PASSWORD  hasło do aplikacji z tego konta (nie zwykłe hasło)
//   MAIL_TO             dokąd trafiają zapytania (domyślnie GMAIL_USER)
//   SMTP_URL            opcjonalnie inna poczta zamiast Gmaila
const { GMAIL_USER, GMAIL_APP_PASSWORD, SMTP_URL } = process.env;
const MAIL_TO = process.env.MAIL_TO || GMAIL_USER;

const MAX_FILES = 6;
const MAX_BYTES = 4 * 1024 * 1024; // Vercel przyjmuje do 4,5 MB na zapytanie

const reply = (status: number, error?: string) =>
  Response.json(error ? { error } : { ok: true }, { status, headers: { 'Cache-Control': 'no-store' } });

export async function POST(request: Request) {
  if (foreign(request)) return reply(403, 'Wyślij formularz ze strony Raf-Bud.');
  if (tooMany(`mail:${ip(request)}`, 5, 600) || tooMany('mail:razem', 40, 3600)) {
    return reply(429, 'Za dużo zapytań naraz. Spróbuj za kilka minut.');
  }
  if (Number(request.headers.get('content-length')) > MAX_BYTES + 200_000) return reply(413, 'Pliki są za duże.');

  let form: FormData;
  try {
    form = await request.formData();
  } catch {
    return reply(400, 'Nie udało się odczytać formularza.');
  }
  const text = (name: string, max: number) => {
    const value = form.get(name);
    return typeof value === 'string' ? value.trim().slice(0, max) : '';
  };
  // Pola jednowierszowe trafiają też do nagłówków maila, więc bez znaków sterujących.
  const line = (name: string, max: number) => text(name, max).replace(/[\p{Cc}\p{Cf}]+/gu, ' ');

  // Ukryte pole. Człowiek go nie widzi, więc wypełnione oznacza bota.
  if (text('www', 200)) return reply(200);

  const job = text('job', 3000);
  const phone = line('phone', 40);
  const email = line('email', 120);
  const town = line('town', 100);
  const region = line('region', 100);
  const address = line('address', 200);
  const noAddress = form.get('noAddress') === 'tak';
  if (!job || !town || phone.replace(/\D/g, '').length < 9 || (!address && !noAddress)) {
    return reply(400, 'Uzupełnij opis, telefon i adres.');
  }
  if (email && !/^[^\s@<>,;"]+@[^\s@<>,;"]+\.[^\s@<>,;"]+$/.test(email)) return reply(400, 'Sprawdź adres e-mail.');

  const files = form.getAll('files').filter((f): f is File => typeof f !== 'string' && f.size > 0);
  if (files.length > MAX_FILES || files.reduce((sum, f) => sum + f.size, 0) > MAX_BYTES) {
    return reply(413, 'Pliki są za duże albo jest ich za dużo.');
  }
  const attachments = [];
  for (const file of files) {
    const content = Buffer.from(await file.arrayBuffer());
    const real = kind(content);
    if (!real) return reply(415, 'Można dodać tylko zdjęcia i PDF.');
    attachments.push({ filename: safeName(file.name, real.ext), contentType: real.type, content });
  }

  if (!MAIL_TO || !(SMTP_URL || (GMAIL_USER && GMAIL_APP_PASSWORD))) {
    console.error('Brak ustawień poczty: GMAIL_USER i GMAIL_APP_PASSWORD');
    return reply(503, 'Wysyłka jest chwilowo niedostępna.');
  }

  const transport = SMTP_URL
    ? nodemailer.createTransport(SMTP_URL)
    : nodemailer.createTransport({ service: 'gmail', auth: { user: GMAIL_USER, pass: GMAIL_APP_PASSWORD } });

  try {
    await transport.sendMail({
      from: { name: 'Strona Raf-Bud', address: GMAIL_USER || MAIL_TO },
      to: MAIL_TO,
      replyTo: email || undefined, // "Odpowiedz" w poczcie pisze od razu do klienta
      subject: `Zapytanie ze strony: ${town}, tel. ${phone}`,
      text: [
        'Co trzeba zamontować:',
        job,
        '',
        `Telefon: ${phone}`,
        `E-mail: ${email || 'nie podano'}`,
        `Miejscowość: ${town}${region && ` (${region})`}`,
        `Adres: ${noAddress ? 'klient nie może teraz podać' : address}`,
        `Pliki: ${files.length || 'brak'}`,
      ].join('\n'),
      attachments,
    });
  } catch (error) {
    console.error('Nie wysłano maila:', error instanceof Error ? error.message : error);
    return reply(502, 'Nie udało się wysłać wiadomości.');
  }
  return reply(200);
}
