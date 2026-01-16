import Image from "next/image";
import React from "react";

export const Header = () => {
    return <header className="bg-white border-b border-slate-200 py-4 px-6">
        <div className="container mx-auto flex justify-between items-center">
            <Image
                src="/next.svg"
                alt="Next.js logo"
                width={120}
                height={30}
                priority
                className="dark:invert"
            />
            <div className="flex items-center gap-4">
                <a
                    href="#"
                    className="text-sm font-medium text-slate-600 hover:text-slate-900"
                >
                    Documentación
                </a>
                <a
                    href="#"
                    className="bg-foreground text-background px-4 py-2 rounded-full text-sm font-medium hover:bg-slate-800"
                >
                    Iniciar sesión
                </a>
            </div>
        </div>
    </header>
}