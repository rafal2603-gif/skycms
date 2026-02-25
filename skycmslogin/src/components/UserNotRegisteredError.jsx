import React from 'react';

const UserNotRegisteredError = () => {
  return (
    <div className="d-flex flex-column align-items-center justify-content-center min-vh-100 bg-light" style={{ background: 'linear-gradient(to bottom, #ffffff, #f8f9fa)' }}>
      <div className="w-100 p-5 bg-white rounded shadow border" style={{ maxWidth: '28rem' }}>
        <div className="text-center">
          <div className="d-inline-flex align-items-center justify-content-center mb-4 rounded-circle" style={{ width: '4rem', height: '4rem', backgroundColor: '#ffedd5' }}>
            <svg className="w-50 h-50" style={{ color: '#ea580c' }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
            </svg>
          </div>
          <h1 className="h2 fw-bold text-dark mb-4">Access Restricted</h1>
          <p className="text-muted mb-5">
            You are not registered to use this application. Please contact the app administrator to request access.
          </p>
          <div className="p-4 rounded bg-light small text-muted text-start">
            <p className="mb-2">If you believe this is an error, you can:</p>
            <ul className="ps-3 mb-0">
              <li className="mb-1">Verify you are logged in with the correct account</li>
              <li className="mb-1">Contact the app administrator for access</li>
              <li>Try logging out and back in again</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default UserNotRegisteredError;
