import React from 'react';

const Layout = ({ children }) => {
    return (
        <div className="min-h-screen w-full bg-gradient-to-br from-indigo-50 via-white to-cyan-50 flex items-center justify-center p-4">
            <div className="w-full max-w-lg">
                {children}
            </div>
        </div>
    );
};

export default Layout;
