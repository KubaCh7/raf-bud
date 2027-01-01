/** Przykleja jednoliterowe spójniki i przyimki do następnego słowa, żeby nie wisiały na końcu linii. */
export const typo = (text: string) => text.replace(/(^|\s)([aiouwz])\s/gi, '$1$2\u00a0');
