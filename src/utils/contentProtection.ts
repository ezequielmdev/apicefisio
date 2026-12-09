/**
 * Proteção anti-plágio não intrusiva:
 * - Mantém "Inspecionar elemento" (botão direito, F12 e Ctrl+Shift+I/J/C) 100% liberado.
 * - Impede arrastar imagens diretamente da página.
 * - Adiciona atribuição automática de direitos autorais ao copiar trechos do site.
 */

function isEditableTarget(target: EventTarget | null): boolean {
  if (!(target instanceof HTMLElement)) return false;
  const tag = target.tagName;
  return (
    tag === 'INPUT' ||
    tag === 'TEXTAREA' ||
    tag === 'SELECT' ||
    target.isContentEditable
  );
}

export function initContentProtection(): () => void {
  if (typeof window === 'undefined' || import.meta.env.DEV) {
    return () => {};
  }

  const handleDragStart = (event: DragEvent) => {
    if (event.target instanceof HTMLImageElement) {
      event.preventDefault();
    }
  };

  const handleCopy = (event: ClipboardEvent) => {
    if (isEditableTarget(event.target)) return;
    const selected = window.getSelection()?.toString().trim();
    if (!selected) return;

    event.preventDefault();
    event.clipboardData?.setData(
      'text/plain',
      `${selected}\n\nFonte: © Ápice Fisioterapia Funcional — Conteúdo protegido pela Lei de Direitos Autorais (Lei nº 9.610/1998).`
    );
  };

  document.addEventListener('dragstart', handleDragStart);
  document.addEventListener('copy', handleCopy);

  return () => {
    document.removeEventListener('dragstart', handleDragStart);
    document.removeEventListener('copy', handleCopy);
  };
}
