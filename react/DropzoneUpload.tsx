import { FileUpload } from './FileUpload';
export function DropzoneUpload(props: Omit<Parameters<typeof FileUpload>[0], 'dropzone'>) {
  return <FileUpload {...props} dropzone />;
}
