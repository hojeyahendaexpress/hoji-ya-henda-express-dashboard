'use client';

import { useDropzone } from '@/hooks/ui/use-dropzone';
import { cn } from '@/lib/utils';
import {
  Cancel01Icon,
  CloudUploadIcon,
} from '@hugeicons-pro/core-solid-rounded';
import { HugeiconsIcon } from '@hugeicons/react';
import { Button } from './Button';

interface DropzoneProps {
  value: File[];
  onChange: (files: File[]) => void;
  accept?: string;
  maxFiles?: number;
  maxSizeMb?: number;
  disabled?: boolean;
  className?: string;
  label?: string;
  hint?: string;
}

export function Dropzone({
  value,
  onChange,
  accept,
  maxFiles,
  maxSizeMb,
  disabled,
  className,
  label = 'Carregar imagens',
  hint = 'Arraste os ficheiros ou clique para selecionar',
}: DropzoneProps) {
  const {
    inputRef,
    isDragActive,
    error,
    previews,
    accept: acceptTypes,
    canAddMore,
    openFileDialog,
    handleInputChange,
    handleDrop,
    handleDragOver,
    handleDragLeave,
    removeFile,
  } = useDropzone({
    value,
    onChange,
    accept,
    maxFiles,
    maxSizeMb,
    disabled,
  });

  return (
    <div className={cn('flex flex-col gap-3', className)}>
      <div
        role='button'
        tabIndex={0}
        onClick={openFileDialog}
        onKeyDown={(event) => {
          if (event.key === 'Enter' || event.key === ' ')
            openFileDialog();
        }}
        onDrop={handleDrop}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        className={cn(
          'flex min-h-35 w-full flex-wrap items-center justify-center gap-4 rounded-lg',
          'border  border-border bg-input px-3 py-3',
          'transition-colors cursor-pointer outline-none',
          'focus-visible:border-primary focus-visible:ring focus-visible:ring-primary-light',
          isDragActive && 'border-primary ring ring-primary-light',
          disabled && 'cursor-not-allowed opacity-50'
        )}
      >
        <input
          ref={inputRef}
          type='file'
          accept={acceptTypes}
          multiple
          hidden
          disabled={disabled}
          onChange={handleInputChange}
        />
        <div
          className={cn(
            'bg-[#ECECFF] shadow-sm shadow-[#7476ED1F] w-full h-full rounded-[8px] px-3 py-6',
            !canAddMore && 'p-0'
          )}
        >
          {canAddMore && (
            <div className='flex flex-col items-center gap-1.5 text-center text-icon'>
              <HugeiconsIcon
                icon={CloudUploadIcon}
                size={42}
                color='#7476ED'
              />
              <span className='text-sm font-medium text-text-primary'>
                {label}
              </span>
              <span className='text-xs text-text-secondary leading-10'>
                {hint}
              </span>

              <Button
                type='button'
                onClick={(event) => {
                  event.stopPropagation();
                  openFileDialog();
                }}
                className='min-w-65.5'
              >
                <div className='flex gap-2 items-center'>
                  <p>Carregar</p>
                  <HugeiconsIcon
                    icon={CloudUploadIcon}
                    size={20}
                    color='currentColor'
                  />
                </div>
              </Button>
            </div>
          )}
        </div>
        {previews.map((preview, index) => (
          <div
            key={preview.url}
            className='group relative size-23 shrink-0 overflow-hidden rounded-lg border border-border'
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={preview.url}
              alt={preview.file.name}
              className='size-full object-cover'
            />

            <button
              type='button'
              onClick={(event) => {
                event.stopPropagation();
                removeFile(index);
              }}
              className='absolute right-1 top-1 flex size-5 items-center justify-center rounded-full bg-foreground/50 text-white opacity-0 transition-opacity group-hover:opacity-100'
            >
              <HugeiconsIcon
                icon={Cancel01Icon}
                size={16}
                color='currentColor'
              />
            </button>
          </div>
        ))}
      </div>
      {error && <p className='text-xs text-destructive'>{error}</p>}
    </div>
  );
}
