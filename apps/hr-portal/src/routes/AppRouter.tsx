import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';

const HRPortalPlaceholder: React.FC = () => {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen p-6 text-center bg-slate-900 text-slate-100">
      <h1 className="text-3xl font-bold text-blue-500 mb-2">HR Management Portal</h1>
      <p className="text-slate-400 max-w-md">
        HR portal management placeholder. Feature modules will be added here.
      </p>
    </div>
  );
};

export const AppRouter: React.FC = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<HRPortalPlaceholder />} />
      </Routes>
    </BrowserRouter>
  );
};
