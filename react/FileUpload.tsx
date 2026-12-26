import { useEffect, useRef, useState } from 'react';
import { FormField, fieldDescription } from './FormField';
type Props = {
  id: string; label: string; files: File[]; onChange: (files: File[]) => void;
  accept?: string; multiple?: boolean; disabled?: boolean; hint?: string; error?: string;
  name?: string; dropzone?: boolean;
};

export function FileUpload({ id, label, files, onChange, accept, multiple = false, disabled = false, hint, error, name, dropzone = false }: Props) {
  const input = useRef<HTMLInputElement>(null);
  const [dragging, setDragging] = useState(false);
  useEffect(() => {
    if (!files.length && input.current) input.current.value = '';
  }, [files]);
  function update(next: File[]) {
    const selected = multiple ? next : next.slice(0, 1);
    if (input.current) {
      const transfer = new DataTransfer();
      selected.forEach(file => transfer.items.add(file));
      input.current.files = transfer.files;
    }
    onChange(selected);
  }
  return <FormField {...{id, label, hint, error}}>
    <div className={dropzone ? 'ds-upload-zone' : ''} data-dragging={dragging}
      onDragOver={event => { if (dropzone) { event.preventDefault(); if (!disabled) setDragging(true); } }}
      onDragLeave={event => { if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setDragging(false); }}
      onDrop={event => {
        if (!dropzone) return;
        event.preventDefault(); setDragging(false);
        if (!disabled) update(Array.from(event.dataTransfer.files));
      }}>
      {dropzone && <p className="ds-upload-title">Drop files here</p>}
      <input ref={input} id={id} name={name} type="file" accept={accept} multiple={multiple} disabled={disabled}
        className="ds-file-input" aria-invalid={error ? true : undefined} aria-describedby={fieldDescription(id, hint, error)}
        onChange={event => update(Array.from(event.target.files ?? []))} />
      <label htmlFor={id} className="ds-file-trigger">{dropzone ? 'Browse files' : 'Choose file'}</label>
    </div>
    {!!files.length && <ul className="ds-upload-list">{files.map((file, index) => <li key={`${file.name}-${index}`} className="ds-upload-item">
      <span className="ds-upload-name">{file.name}</span>
      <button type="button" disabled={disabled} aria-label={`Remove ${file.name}`} onClick={() => update(files.filter((_, i) => i !== index))} className="text-brand-700">Remove</button>
    </li>)}</ul>}
  </FormField>;
}
