"use client"
import React, {useEffect, useRef, useState} from 'react';
import {G6Controller} from "@/app/ui/grafo_quejas/controller/g6_graph_controller";
import {IEmpleado} from '@/lib/definitions/Empleado';
import {GrafoDialogEmpleado} from "@/app/ui/grafo_quejas/grafo_dialog_nodos";
import {RelationshipDialog} from "@/app/ui/grafo_quejas/grafo_dialog_arcos";
import {resizeHandler} from "@/lib/utils";
import {GrafoSidePanel} from "@/app/ui/grafo_quejas/components/grafo_side_panel";
import {TFilterOptions} from "@/app/ui/grafo_quejas/controller/types";
import {filterData} from "@/app/ui/grafo_quejas/controller/handler_data";
import {useDebounce} from "use-debounce";

export const GrafoQueja = ({ empleadosData }: { empleadosData: IEmpleado[] }) => {
    const containerRef = useRef<HTMLDivElement>(null);
    const controllerRef = useRef<G6Controller | null>(null);
    const [currentController, setCurrentController] = useState<G6Controller | null>(null);
    const [availableHeight, setAvailableHeight] = useState<number | null>(null);
    const [filters, setFilters] = useState<TFilterOptions>({});
    const [debouncedFilters] = useDebounce(filters, 300);

    // Manejo de resize dinámico
    useEffect(() => {
        window.addEventListener("resize", resizeHandler);
        setAvailableHeight(resizeHandler());
    }, []);

    useEffect(() => {
        if (containerRef.current && availableHeight != null) {
            // Limpiar el grafo anterior
            controllerRef.current?.destroy();

            // Crear nuevo controlador G6
            const empleadosFiltrados = filterData(empleadosData, debouncedFilters);

            controllerRef.current = new G6Controller(containerRef.current, empleadosFiltrados);
            setCurrentController(controllerRef.current);
        }

        // Cleanup al desmontar
        return () => {
            controllerRef.current?.destroy();
            controllerRef.current = null;
        };
    }, [empleadosData, availableHeight, debouncedFilters]);

    if (availableHeight === null && !currentController) {
        return (
            <div className="text-center py-8 text-muted-foreground">
                Cargando grafo...
            </div>
        );
    }

    return (
        <>
            <RelationshipDialog  currentController={currentController}/>
            <GrafoDialogEmpleado currentController={currentController}/>
            <div
                className="flex p-5 gap-5"
                style={{
                    height: availableHeight,
                    overflowY: "auto",
                }}
            >
                <GrafoSidePanel empleados={empleadosData} filters={filters} setFilters={setFilters} />
                <div
                    ref={containerRef}
                    style={{
                        height: "100%",
                        width: "100%",
                        flex: 1,
                        border: "1px solid black",
                    }}
                />
            </div>
        </>
    );
};