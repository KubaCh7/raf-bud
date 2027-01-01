import { useEffect, useId, useRef, useState, type InputHTMLAttributes, type KeyboardEvent, type ReactNode } from 'react';

type Props<T> = Omit<InputHTMLAttributes<HTMLInputElement>, 'onChange' | 'value' | 'onSelect'> & {
  value: string;
  onChange: (value: string) => void;
  /** Pobiera podpowiedzi dla wpisanego tekstu. */
  search: (text: string, signal: AbortSignal) => Promise<T[]>;
  onPick: (item: T) => void;
  render: (item: T) => ReactNode;
  minLength?: number;
  delay?: number;
  source?: string;
};

/** Zwykłe pole tekstowe z listą podpowiedzi. Z listy nie trzeba korzystać. */
export function Suggest<T>({ value, onChange, search, onPick, render, minLength = 2, delay = 0, source, ...input }: Props<T>) {
  const id = useId();
  const [items, setItems] = useState<T[]>([]);
  const [open, setOpen] = useState(false);
  const [focused, setFocused] = useState(false);
  const [active, setActive] = useState(-1);
  const [typed, setTyped] = useState(false);
  const latest = useRef(search);
  latest.current = search;

  useEffect(() => {
    if (!typed) return;
    if (value.trim().length < minLength) {
      setItems([]);
      return;
    }
    const abort = new AbortController();
    const timer = setTimeout(() => {
      latest
        .current(value, abort.signal)
        .then((found) => {
          if (abort.signal.aborted) return;
          setItems(found);
          setActive(-1);
          setOpen(true);
        })
        .catch(() => undefined);
    }, delay);
    return () => {
      clearTimeout(timer);
      abort.abort();
    };
  }, [value, typed, minLength, delay]);

  // Podpowiedzi mogą przyjść, gdy ktoś jest już w innym polu. Wtedy nie mogą nic zasłaniać.
  const shown = focused && open && items.length > 0;

  const pick = (item: T) => {
    setTyped(false);
    setOpen(false);
    setItems([]);
    onPick(item);
  };

  const onKeyDown = (e: KeyboardEvent) => {
    if (!shown) return;
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
      e.preventDefault();
      const step = e.key === 'ArrowDown' ? 1 : -1;
      setActive((active + step + items.length + (active < 0 && step < 0 ? 1 : 0)) % items.length);
    } else if (e.key === 'Enter' && active >= 0) {
      e.preventDefault();
      pick(items[active]);
    } else if (e.key === 'Escape') {
      setOpen(false);
    }
  };

  return (
    <span className="relative block font-normal">
      <input
        {...input}
        value={value}
        autoComplete="off"
        role="combobox"
        aria-autocomplete="list"
        aria-expanded={shown}
        aria-controls={id}
        aria-activedescendant={shown && active >= 0 ? `${id}-${active}` : undefined}
        onChange={(e) => {
          setTyped(true);
          onChange(e.target.value);
        }}
        onFocus={() => {
          setFocused(true);
          setOpen(true);
        }}
        onBlur={() => {
          setFocused(false);
          setOpen(false);
        }}
        onKeyDown={onKeyDown}
      />
      {shown && (
        <span className="absolute inset-x-0 top-full z-20 mt-1 block border border-[#8D98A5] bg-white shadow-lg" onMouseDown={(e) => e.preventDefault()}>
          <span id={id} role="listbox" className="block max-h-[310px] overflow-y-auto">
            {items.map((item, i) => (
              <span
                key={i}
                id={`${id}-${i}`}
                role="option"
                aria-selected={i === active}
                className={`block min-h-11 cursor-pointer px-3 py-2 ${i === active ? 'bg-pale' : 'hover:bg-pale'}`}
                onClick={(e) => {
                  e.preventDefault();
                  pick(item);
                }}
              >
                {render(item)}
              </span>
            ))}
          </span>
          {source && <span className="block border-t border-line px-3 py-1 text-xs text-muted">{source}</span>}
        </span>
      )}
    </span>
  );
}
