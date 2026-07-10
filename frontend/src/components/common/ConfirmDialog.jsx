import { Modal } from './Modal';
import { Button } from './Button';
import { FaExclamationTriangle } from 'react-icons/fa';

export const ConfirmDialog = ({
  isOpen,
  onClose,
  onConfirm,
  title = 'Konfirmasi',
  message = 'Apakah Anda yakin ingin melakukan tindakan ini?',
  confirmText = 'Ya, Lanjutkan',
  cancelText = 'Batal',
  type = 'danger',
  isLoading = false
}) => {
  return (
    <Modal isOpen={isOpen} onClose={onClose} title={title} maxWidth="max-w-sm">
      <div className="flex flex-col items-center text-center py-4">
        <div className={`w-16 h-16 rounded-full flex items-center justify-center mb-4 ${
          type === 'danger' ? 'bg-red-100 text-red-500' : 'bg-yellow-100 text-yellow-500'
        }`}>
          <FaExclamationTriangle className="w-8 h-8" />
        </div>
        <p className="text-slate-600 dark:text-slate-300 mb-6">{message}</p>
        
        <div className="flex w-full gap-3">
          <Button 
            variant="secondary" 
            onClick={onClose} 
            fullWidth 
            disabled={isLoading}
          >
            {cancelText}
          </Button>
          <Button 
            variant={type === 'danger' ? 'danger' : 'primary'} 
            onClick={onConfirm} 
            fullWidth 
            isLoading={isLoading}
          >
            {confirmText}
          </Button>
        </div>
      </div>
    </Modal>
  );
};
