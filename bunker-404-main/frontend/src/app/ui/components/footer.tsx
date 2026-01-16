import Image from "next/image";
import React from "react";

export const Footer = () =>{
    return <footer className="bg-white border-t border-slate-200 py-6 px-4">
        <div className="container mx-auto flex flex-wrap justify-center md:justify-between items-center">
            <p className="text-sm text-slate-600 mb-4 md:mb-0">
                © 2023 BUNKER 404. Todos los derechos reservados.
            </p>
            <div className="flex gap-6">
                <a
                    className="flex items-center gap-2 text-sm text-slate-600 hover:text-slate-900"
                    href="#"
                >
                    <Image src="/file.svg" alt="Docs" width={16} height={16} aria-hidden/>
                    Documentación
                </a>
                <a
                    className="flex items-center gap-2 text-sm text-slate-600 hover:text-slate-900"
                    href="#"
                >
                    <Image src="/globe.svg" alt="Web" width={16} height={16} aria-hidden/>
                    Sitio Web
                </a>
                <a
                    className="flex items-center gap-2 text-sm text-slate-600 hover:text-slate-900"
                    href="#"
                >
                    <Image src="/window.svg" alt="Examples" width={16} height={16} aria-hidden/>
                    Ejemplos
                </a>
            </div>
        </div>
    </footer>
}