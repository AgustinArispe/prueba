import React from 'react';
import {Header} from "@/app/ui/components/header";
import {Footer} from "@/app/ui/components/footer";

const RedirectToLoginLayout = async ({
                                         children,
                                     }: Readonly<{
    children: React.ReactNode;
}>) => {

    return <React.Fragment>
        {/* Header con logo */}
        <div id={"header"} className={"w-full h-fit"}>
            <Header/>
        </div>
        {children}
        {/* Footer */}
        <div id={"footer"} className={"w-full h-fit"}>
            <Footer/>
        </div>
    </React.Fragment>
}

export default RedirectToLoginLayout;