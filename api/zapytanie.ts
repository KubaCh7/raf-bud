import nodemailer from 'nodemailer';

// Zmienne ustawiane w Vercelu (Settings > Environment Variables):
//   GMAIL_USER          konto Gmail, z którego wychodzi mail
//   GMAIL_APP_PASSWORD  hasło do aplikacji z tego konta (nie zwykłe hasło)
//   MAIL_TO             dokąd trafiają zapytania (domyślnie GMAIL_USER)
//   SMTP_URL            opcjonalnie inna poczta zamiast Gmaila
const { GMAIL_USER, GMAIL_APP_PASSWORD, SMTP_URL } = process.env;
const MAIL_TO = process.env.MAIL_TO || GMAIL_USER;

const MAX_FILES = 6;
const MAX_BYTES = 4 * 1024 * 1024; // Vercel przyjmuje do 4,5 MB na zapytanie
const TYPES = /^(image\/(jpeg|png|webp|heic|heif)|application\/pdf)$/;

const reply = (status: number, error?: string) => Response.json(error ? { error } : { ok: true }, { status });

export async function POST(request: Request) {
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

  // Ukryte pole. Człowiek go nie widzi, więc wypełnione oznacza bota.
  if (text('www', 200)) return reply(200);

  const job = text('job', 3000);
  const phone = text('phone', 40);
  const town = text('town', 100);
  const region = text('region', 100);
  const address = text('address', 200);
  const noAddress = form.get('noAddress') === 'tak';
  if (!job || !town || phone.replace(/\D/g, '').length < 9 || (!address && !noAddress)) {
    return reply(400, 'Uzupełnij opis, telefon i adres.');
  }

  const files = form.getAll('files').filter((f): f is File => typeof f !== 'string' && f.size > 0);
  if (files.length > MAX_FILES || files.reduce((sum, f) => sum + f.size, 0) > MAX_BYTES) {
    return reply(413, 'Pliki są za duże albo jest ich za dużo.');
  }
  if (files.some((f) => !TYPES.test(f.type))) return reply(415, 'Można dodać tylko zdjęcia i PDF.');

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
      subject: `Zapytanie ze strony: ${town}, tel. ${phone}`,
      text: [
        'Co trzeba zamontować:',
        job,
        '',
        `Telefon: ${phone}`,
        `Miejscowość: ${town}${region && ` (${region})`}`,
        `Adres: ${noAddress ? 'klient nie może teraz podać' : address}`,
        `Pliki: ${files.length || 'brak'}`,
      ].join('\n'),
      attachments: await Promise.all(
        files.map(async (f) => ({ filename: f.name, contentType: f.type, content: Buffer.from(await f.arrayBuffer()) })),
      ),
    });
  } catch (error) {
    console.error('Nie wysłano maila:', error instanceof Error ? error.message : error);
    return reply(502, 'Nie udało się wysłać wiadomości.');
  }
  return reply(200);
}
