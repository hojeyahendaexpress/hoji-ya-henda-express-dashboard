'use client';

import { Modal } from '@/components/dashboard/ui/modal-components/modal';
import { ModalContent } from '@/components/dashboard/ui/modal-components/modal-content';
import { ModalHeader } from '@/components/dashboard/ui/modal-components/modal-header';
import ModalScrollbar from '../ui/modal-components/modal-scrollbar';
import { CreateProductForm } from './create-product-form';

interface CreateProductModalProps {
  isOpen: boolean;
  onClose: () => void;
  isEditing?: boolean;
}

export function CreateProductModal({
  isOpen,
  onClose,
  isEditing = false,
}: CreateProductModalProps) {
  return (
    <Modal isOpen={isOpen} onClose={onClose}>
      <ModalContent className='min-w-229.75' onClose={onClose}>
        <ModalHeader
          title={isEditing ? 'Editar Produto' : 'Cadastrar Produto'}
          description='Cadastre-se em poucos passos e acesse fornecedores e compradores verificados em toda Angola'
        />

        <ModalScrollbar>
          <CreateProductForm
            onCancel={onClose}
            isEditing={isEditing}
          />
        </ModalScrollbar>
      </ModalContent>
    </Modal>
  );
}
