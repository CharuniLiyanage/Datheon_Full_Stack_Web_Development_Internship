import { useEffect } from "react";

export default function useModalFocus(isOpen) {
  useEffect(() => {
    if (!isOpen) return;

    const previousFocus = document.activeElement;

    const getDialog = () =>
      document.querySelector(
        '[aria-modal="true"]'
      );

    const getFocusableElements = (dialog) =>
      Array.from(
        dialog.querySelectorAll(
          'button:not([disabled]), input:not([disabled]):not([type="hidden"]), select:not([disabled]), textarea:not([disabled]), a[href], [tabindex="0"]'
        )
      ).filter(
        (element) => element.getClientRects().length > 0
      );

    const frame = requestAnimationFrame(() => {
      const dialog = getDialog();

      if (!dialog) return;

      if (!dialog.contains(document.activeElement)) {
        const elements = getFocusableElements(dialog);
        elements[0]?.focus();
      }
    });

    const handleKeyDown = (event) => {
      if (event.key !== "Tab") return;

      const dialog = getDialog();

      if (!dialog) return;

      const elements = getFocusableElements(dialog);

      if (elements.length === 0) {
        event.preventDefault();
        return;
      }

      const firstElement = elements[0];
      const lastElement = elements[elements.length - 1];
      const activeElement = document.activeElement;

      if (!dialog.contains(activeElement)) {
        event.preventDefault();

        if (event.shiftKey) {
          lastElement.focus();
        } else {
          firstElement.focus();
        }

        return;
      }

      if (event.shiftKey && activeElement === firstElement) {
        event.preventDefault();
        lastElement.focus();
      } else if (
        !event.shiftKey &&
        activeElement === lastElement
      ) {
        event.preventDefault();
        firstElement.focus();
      }
    };

    document.addEventListener("keydown", handleKeyDown);

    return () => {
      cancelAnimationFrame(frame);

      document.removeEventListener(
        "keydown",
        handleKeyDown
      );

      if (
        previousFocus instanceof HTMLElement &&
        previousFocus.isConnected &&
        !getDialog()?.contains(previousFocus)
      ) {
        previousFocus.focus();
      }
    };
  }, [isOpen]);
}