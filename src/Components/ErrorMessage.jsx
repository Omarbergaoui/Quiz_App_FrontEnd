import React, { useState } from 'react'
import { X } from "lucide-react";

export default React.memo(function ErrorMessage({ message }) {
  const [visible, setVisible] = useState(true);

  if (!visible) return null;

  return (
    <div className="relative bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded-lg mb-4">
      <button onClick={() => setVisible(false)} className="absolute top-2 right-2 cursor-pointer text-red-700 hover:text-red-900">
        <X size={18} />
      </button>
      <p className="text-sm font-medium">{message}</p>
    </div>
  );
});
