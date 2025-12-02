
import React from 'react';
import { Helmet } from 'react-helmet-async';

const DiplomaWelcomePage = () => {
  return (
    <>
      <Helmet>
        <title>Diploma Welcome | Hostinger Horizons</title>
        <meta name="description" content="Welcome page for diploma program students." />
      </Helmet>
      <div className="container mx-auto px-4 py-16 text-center">
        <h1 className="text-4xl font-bold text-gray-800 mb-4">Welcome to the Diploma Program!</h1>
        <p className="text-lg text-gray-600">This is a placeholder page for diploma students.</p>
        <p className="text-md text-gray-500 mt-2">More content will be added here soon.</p>
      </div>
    </>
  );
};

export default DiplomaWelcomePage;
