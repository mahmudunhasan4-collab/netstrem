import React from 'react';

interface ToastProps {
  message: string;
  type?: 'success' | 'error' | 'info';
}

const Toast: React.FC<ToastProps> = ({ message, type = 'info' }) => {
  const bgColor = type === 'success' ? 'bg-green-500' : type === 'error' ? 'bg-red-500' : 'bg-accent';
  return (
    <div className={`fixed bottom-8 left-1/2 transform -translate-x-1/2 px-4 py-2 rounded text-white shadow-lg z-50 ${bgColor}`}>
      {message}
    </div>
  );
};

export default Toast;
