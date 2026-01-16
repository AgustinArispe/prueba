"use client"
import {Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle} from "@/components/ui/dialog"
import {Card, CardContent, CardHeader, CardTitle} from "@/components/ui/card"
import {Users} from "lucide-react"
import {EmpleadoCard} from "@/app/ui/grafo_quejas/components/empleado_relacion";
import {InformacionRelacionCard} from "@/app/ui/grafo_quejas/components/informacion_relacion";
import {QuejasCard} from "@/app/ui/grafo_quejas/components/quejas";
import {InteraccionesYConclusionesCard} from "@/app/ui/grafo_quejas/components/interacciones_y_conclusiones";
import {G6Controller} from "@/app/ui/grafo_quejas/controller/g6_graph_controller";
import React, {useEffect, useState} from "react";



export function RelationshipDialog({currentController} : {currentController: G6Controller | null}) {

    const [open, setOpen] = React.useState(false);
    const [idEmpleados, setIdEmpleados] = useState<{idEmpleado1: string, idEmpleado2:string} | undefined>(undefined);


    useEffect(() => {
        if (!currentController) {
            return;
        }

        currentController.setOnClickArcoListener((evt) => {
            const id = evt.target.id;
            const [idEmpleado1, idEmpleado2] = id.split('-');
            if (!idEmpleado1 || !idEmpleado2) {
                console.error("Invalid edge ID format:", id);
                return;
            }
            setIdEmpleados({ idEmpleado1, idEmpleado2 });
            setOpen(true)
        })
    }, [currentController]);


    useEffect(() => {
        if (!open) {
            setIdEmpleados(undefined)
        }
    }, [open]);

    if (!currentController) {
        return (
            <div className="text-center py-8 text-muted-foreground">
                Cargando grafo...
            </div>
        );
    }


    return (
        <Dialog open={open} onOpenChange={setOpen}>
            <DialogContent className="min-w-[55vw] max-w-none max-h-[90vh] overflow-y-auto">
                <DialogHeader>
                    <DialogTitle className="flex items-center gap-2">
                        <Users className="h-5 w-5"/>
                        Información de la Relación
                    </DialogTitle>
                    <DialogDescription>
                        Detalles de la relación entre empleados, quejas asociadas e interacciones
                    </DialogDescription>
                </DialogHeader>

                <div className="space-y-6">
                    {idEmpleados && ( <React.Fragment>
                        {/* Información de los empleados involucrados */}
                        <Card>
                            <CardHeader>
                                <CardTitle className="text-lg">Empleados Involucrados</CardTitle>
                            </CardHeader>
                            <CardContent>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    {/* Empleado 1 */}
                                    <EmpleadoCard idEmpleado={idEmpleados.idEmpleado1}/>

                                    {/* Empleado 2 */}
                                    <EmpleadoCard idEmpleado={idEmpleados.idEmpleado2}/>

                                </div>
                            </CardContent>
                        </Card>

                        {/* Información de la relación */}
                        <InformacionRelacionCard idEmpleado1={idEmpleados.idEmpleado1} idEmpleado2={idEmpleados.idEmpleado2}/>


                        {/* Quejas asociadas */}
                        <QuejasCard idEmpleado1={idEmpleados.idEmpleado1} idEmpleado2={idEmpleados.idEmpleado2}/>

                        {/* Interacciones y conclusiones */}
                        <InteraccionesYConclusionesCard idEmpleado1={idEmpleados.idEmpleado1} idEmpleado2={idEmpleados.idEmpleado2}/>
                    </React.Fragment>)}
                </div>
            </DialogContent>
        </Dialog>
    )
}




