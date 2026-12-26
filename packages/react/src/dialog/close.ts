/** Closes it unless onCancel refuses. Safari before 18.4 has no requestClose(). */
export function requestClose(dialog: HTMLDialogElement) {
  if (dialog.requestClose) dialog.requestClose();
  else if (dialog.dispatchEvent(new Event("cancel", { cancelable: true }))) dialog.close();
}

function isOutside(dialog: HTMLDialogElement, { target, clientX, clientY }: MouseEvent) {
  const { left, right, top, bottom } = dialog.getBoundingClientRect();
  return target === dialog && (clientX < left || clientX > right || clientY < top || clientY > bottom);
}

/** For Safari before 27.3, which has no closedby. A press that starts inside, such as selecting text, does not count. */
export function closeOnClickOutside(dialog: HTMLDialogElement) {
  let startedOutside = false;
  const press = (event: PointerEvent) => {
    startedOutside = isOutside(dialog, event);
  };
  const click = (event: MouseEvent) => {
    if (startedOutside && isOutside(dialog, event)) requestClose(dialog);
    startedOutside = false;
  };
  dialog.addEventListener("pointerdown", press);
  dialog.addEventListener("click", click);
  return () => {
    dialog.removeEventListener("pointerdown", press);
    dialog.removeEventListener("click", click);
  };
}
