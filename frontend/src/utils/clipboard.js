/**
 * Copies text to the system clipboard and resolves only when copy actually succeeds.
 */
export async function copyToClipboard(text) {
  if (!text || typeof text !== 'string') {
    throw new Error('Nothing to copy.');
  }

  if (navigator.clipboard && window.isSecureContext) {
    await navigator.clipboard.writeText(text);
    return true;
  }

  // Fallback for non-HTTPS local origins
  const textarea = document.createElement('textarea');
  textarea.value = text;
  textarea.setAttribute('readonly', '');
  textarea.style.position = 'fixed';
  textarea.style.top = '-9999px';
  textarea.style.left = '-9999px';
  document.body.appendChild(textarea);
  textarea.focus();
  textarea.select();

  try {
    const succeeded = document.execCommand('copy');
    if (!succeeded) {
      throw new Error('Clipboard copy command was rejected.');
    }
    return true;
  } finally {
    document.body.removeChild(textarea);
  }
}
