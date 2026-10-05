'use client';

import { StoreForm } from '@/components/dashboard/stores/store-form';
import { Modal } from '@/components/dashboard/ui/modal-components/modal';
import { ModalContent } from '@/components/dashboard/ui/modal-components/modal-content';
import { ModalHeader } from '@/components/dashboard/ui/modal-components/modal-header';
import ModalScrollbar from '../ui/modal-components/modal-scrollbar';

interface CreateStoreModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function CreateStoreModal({ isOpen, onClose }: CreateStoreModalProps) {
  return (
    <Modal isOpen={isOpen} onClose={onClose}>
      <ModalContent className='min-w-229.75' onClose={onClose}>
        <ModalHeader
          title='Cadastrar Loja'
          description='Cadastre-se em poucos passos e acesse fornecedores e compradores verificados em toda Angola'
        />

        <ModalScrollbar>
          <StoreForm onCancel={onClose} />
        </ModalScrollbar>
      </ModalContent>
    </Modal>
  );
}
