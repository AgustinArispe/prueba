import React from 'react';

const AuthLayout = async ({
                                         children,
                                     }: Readonly<{
    children: React.ReactNode;
}>) => {
    return <React.Fragment>
        <main className="flex-1">
            {children}
        </main>
    </React.Fragment>
}

export default AuthLayout;