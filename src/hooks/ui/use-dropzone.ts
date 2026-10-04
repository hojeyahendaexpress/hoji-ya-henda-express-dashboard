/* eslint-disable react-hooks/set-state-in-effect */

'use client';

import {
  ChangeEvent,
  DragEvent,
  useCallback,
  useEffect,
  useRef,
  useState,
} from 'react';

export interface DropzonePreview {
  file: File;
  url: string;
}

interface UseDropzoneProps {
  value: File[];
  onChange: (files: File[]) => void;
  accept?: string;
  maxFiles?: number;
  maxSizeMb?: number;
  disabled?: boolean;
}

export function useDropzone({
  value,
  onChange,
  accept = 'image/jpeg,image/png,image/webp',
  maxFiles = 10,
  maxSizeMb = 30,
  disabled = false,
}: UseDropzoneProps) {
  const inputRef = useRef<HTMLInputElement>(null);

  const [isDragActive, setIsDragActive] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [previews, setPreviews] = useState<DropzonePreview[]>([]);

  useEffect(() => {
    const nextPreviews = value.map((file) => ({
      file,
      url: URL.createObjectURL(file),
    }));

    setPreviews(nextPreviews);

    return () => {
      nextPreviews.forEach((preview) => URL.revokeObjectURL(preview.url));
    };
  }, [value]);

  const acceptedTypes = accept.split(',').map((type) => type.trim());

  const validateFiles = useCallback(
    (files: File[]) => {
      const validFiles: File[] = [];

      for (const file of files) {
        if (!acceptedTypes.includes(file.type)) {
          setError('Formato de ficheiro não suportado');
          continue;
        }

        if (file.size > maxSizeMb * 1024 * 1024) {
          setError(`O ficheiro não pode ultrapassar ${maxSizeMb}MB`);
          continue;
        }

        validFiles.push(file);
      }

      return validFiles;
    },
    [acceptedTypes, maxSizeMb]
  );

  const addFiles = useCallback(
    (files: FileList | File[]) => {
      if (disabled) return;

      setError(null);

      const incoming = validateFiles(Array.from(files));
      const combined = [...value, ...incoming].slice(0, maxFiles);

      onChange(combined);
    },
    [disabled, validateFiles, value, onChange, maxFiles]
  );

  const removeFile = useCallback(
    (index: number) => {
      onChange(value.filter((_, i) => i !== index));
    },
    [value, onChange]
  );

  const openFileDialog = useCallback(() => {
    if (!disabled) inputRef.current?.click();
  }, [disabled]);

  const handleInputChange = useCallback(
    (event: ChangeEvent<HTMLInputElement>) => {
      if (event.target.files) addFiles(event.target.files);
      event.target.value = '';
    },
    [addFiles]
  );

  const handleDrop = useCallback(
    (event: DragEvent<HTMLDivElement>) => {
      event.preventDefault();
      setIsDragActive(false);
      if (event.dataTransfer.files) addFiles(event.dataTransfer.files);
    },
    [addFiles]
  );

  const handleDragOver = useCallback(
    (event: DragEvent<HTMLDivElement>) => {
      event.preventDefault();
      if (!disabled) setIsDragActive(true);
    },
    [disabled]
  );

  const handleDragLeave = useCallback((event: DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    setIsDragActive(false);
  }, []);

  return {
    inputRef,
    isDragActive,
    error,
    previews,
    accept,
    canAddMore: value.length < maxFiles,
    openFileDialog,
    handleInputChange,
    handleDrop,
    handleDragOver,
    handleDragLeave,
    removeFile,
  };
}
