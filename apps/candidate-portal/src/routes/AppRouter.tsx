import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';

const CandidateApplicationPlaceholder: React.FC = () => {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen p-6 text-center">
      <h1 className="text-3xl font-bold text-brand-600 mb-2">Candidate Portal</h1>
      <p className="text-gray-600 max-w-md">
        Candidate application placeholder. Feature implementations will be added here.
      </p>
    </div>
  );
};

export const AppRouter: React.FC = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<CandidateApplicationPlaceholder />} />
      </Routes>
    </BrowserRouter>
  );
};
