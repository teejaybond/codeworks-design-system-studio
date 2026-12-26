export function ValidationMessage({ message, id }: { message?: string; id: string }) {
  return message ? <p id={id} className="ds-validation-message">{message}</p> : null;
}
