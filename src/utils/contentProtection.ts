/**
 * Camada de proteção dissuasória anti-plágio no navegador do visitante.
 * - Desabilita menu de contexto (botão direito) em textos e imagens.
 * - Impede arrastar imagens e atalhos comuns de cópia/salvamento/inspeção casual.
 * - Preserva 100% da usabilidade em campos de formulário (<input>, <textarea>, <select>).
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

  const handleContextMenu = (event: MouseEvent) => {
    if (isEditableTarget(event.target)) return;
    event.preventDefault();
  };

  const handleDragStart = (event: DragEvent) => {
    if (event.target instanceof HTMLImageElement) {
      event.preventDefault();
    }
  };

  const handleCopy = (event: ClipboardEvent) => {
    if (isEditableTarget(event.target)) return;
    event.preventDefault();
    event.clipboardData?.setData(
      'text/plain',
      '© Ápice Fisioterapia Funcional — Conteúdo protegido pela Lei de Direitos Autorais (Lei nº 9.610/1998).'
    );
  };

  const handleKeyDown = (event: KeyboardEvent) => {
    if (isEditableTarget(event.target)) return;

    const key = event.key.toLowerCase();
    const ctrlOrMeta = event.ctrlKey || event.metaKey;

    const blockedDevTools =
      event.key === 'F12' ||
      (ctrlOrMeta && event.shiftKey && ['i', 'j', 'c'].includes(key));

    const blockedSourceOrSave =
      ctrlOrMeta && ['u', 's', 'p', 'c'].includes(key);

    if (blockedDevTools || blockedSourceOrSave) {
      event.preventDefault();
      event.stopPropagation();
    }
  };

  document.addEventListener('contextmenu', handleContextMenu);
  document.addEventListener('dragstart', handleDragStart);
  document.addEventListener('copy', handleCopy);
  document.addEventListener('keydown', handleKeyDown, { capture: true });

  return () => {
    document.removeEventListener('contextmenu', handleContextMenu);
    document.removeEventListener('dragstart', handleDragStart);
    document.removeEventListener('copy', handleCopy);
    document.removeEventListener('keydown', handleKeyDown, { capture: true });
  };
}
