import React from 'react';

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  children: React.ReactNode;
}

export function Modal({ isOpen, onClose, title, children }: ModalProps) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-5" onClick={onClose}>
      <div 
        className="bg-white p-8 rounded-3xl w-full max-w-sm shadow-2xl" 
        onClick={e => e.stopPropagation()}
      >
        <h2 className="text-2xl font-bold text-gray-900 mb-6">{title}</h2>
        <div className="flex flex-col gap-4">
            {children}
        </div>
      </div>
    </div>
  );
}
