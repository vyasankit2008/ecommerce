"use client";

import { createContext, useContext, useState, ReactNode, useRef } from "react";

type ToastType = "success" | "error" | "info" | "warning";

type Toast = {
  id: string;

  message: string;

  type: ToastType;
};

type ToastContextType = {
  showToast: (message: string, type?: ToastType) => void;
};

const ToastContext = createContext<ToastContextType | null>(null);

export function ToastProvider({ children }: { children: ReactNode }) {
  const [toasts, setToasts] = useState<Toast[]>([]);

  const counter = useRef(0);

  function createId() {
    counter.current += 1;

    return `${Date.now()}-${counter.current}`;
  }

  function removeToast(id: string) {
    setToasts((prev) => prev.filter((toast) => toast.id !== id));
  }

  function showToast(message: string, type: ToastType = "info") {
    const id = createId();

    setToasts((prev) => [
      ...prev,

      {
        id,
        message,
        type,
      },
    ]);

    setTimeout(() => {
      removeToast(id);
    }, 20000);
  }

  return (
    <ToastContext.Provider
      value={{
        showToast,
      }}
    >
      {children}

      <div
        className="
        fixed
        top-5
        right-5
        z-[9999]
        flex
        flex-col
        gap-3
        "
      >
        {toasts.map((toast) => (
          <ToastItem
            key={toast.id}
            toast={toast}
            onClose={() => removeToast(toast.id)}
          />
        ))}
      </div>
    </ToastContext.Provider>
  );
}

function ToastItem({ toast, onClose }: { toast: Toast; onClose: () => void }) {
  const styles = {
    success: {
      bg: "bg-green-600",
      icon: "✓",
    },

    error: {
      bg: "bg-red-600",
      icon: "✕",
    },

    info: {
      bg: "bg-blue-600",
      icon: "i",
    },

    warning: {
      bg: "bg-yellow-500",
      icon: "!",
    },
  };

  const current = styles[toast.type];

  return (
    <div
      className={`
 ${current.bg}

 text-white

 min-w-[320px]

 px-5

 py-4

 rounded-xl

 shadow-2xl

 flex

 items-center

 justify-between

 gap-4

 animate-slide-in

 `}
    >
      <div
        className="
   flex
   items-center
   gap-3
   "
      >
        <p
          className="
    text-sm
    font-medium
    "
        >
          {toast.message}
        </p>
      </div>

      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation();

          onClose();
        }}
        className="

        bg-white/20
     rounded-full
     w-7
     h-7
     flex
     items-center
     justify-center
     font-bold
         
    "
      >
        {current.icon}
      </button>
    </div>
  );
}

export function useToast() {
  const context = useContext(ToastContext);

  if (!context) {
    throw new Error("useToast must be inside ToastProvider");
  }

  return context;
}
