import React from 'react';
import type { ReactNode } from 'react';

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  children: ReactNode;
}

const Modal: React.FC<ModalProps> = ({ isOpen, onClose, children }) => {
  if (!isOpen) return null;
  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-background text-text rounded-lg p-6 shadow-xl min-w-[300px]">
        {children}
        <button onClick={onClose} className="mt-4 px-4 py-2 bg-accent text-white rounded hover:bg-blue-600">Close</button>
      </div>
    </div>
  );
};
export default Modal;
