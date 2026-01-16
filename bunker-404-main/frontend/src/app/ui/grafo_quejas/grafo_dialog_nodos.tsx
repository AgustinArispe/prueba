import {Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle} from "@/components/ui/dialog";
import {Card, CardContent, CardHeader, CardTitle} from "@/components/ui/card";
import {COLOR_RELACIONES, COLORS_NODES} from "@/app/ui/grafo_quejas/controller/types";
import {Badge} from "lucide-react";
import React, {useEffect} from "react";
import {G6Controller} from "@/app/ui/grafo_quejas/controller/g6_graph_controller";
import {IEmpleado } from "@/lib/definitions/Empleado";

export const GrafoDialogEmpleado = ({currentController} : {currentController: G6Controller | null}) => {

    const [open, setOpen] = React.useState(false);
    const [empleado, setEmpleado] = React.useState<IEmpleado | undefined>(undefined);
    const [empleados, setEmpleados] = React.useState<Map<string, IEmpleado> | undefined>(undefined);

    useEffect(() => {
        if (!currentController) {
            return;
        }

        currentController.setOnNodeClickListener((evt)=>{
            // convertir empleados en un map por id y nombre
            const empleadoData = currentController.retrieveData(evt.target.id);
            const empleadosMap = new Map<string, IEmpleado>(currentController.getEmpleados().map(emp => [emp.id, emp]));

            if (!empleadoData) {
                console.error("Empleado data not found for node:", evt.target.id);
                return;
            }

            setEmpleados(empleadosMap);
            setEmpleado(empleadoData)
            setOpen(true);
        })
    }, [currentController]);


    useEffect(() => {
        if (!open) {
            setEmpleado(undefined)
        }
    }, [open]);

    return <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="min-w-3xl max-w-3xl max-h-[80vh]">
            <DialogHeader>
                <DialogTitle>Información del Empleado</DialogTitle>
                <DialogDescription>Detalles y relaciones del empleado seleccionado</DialogDescription>
            </DialogHeader>

            {empleado && (
                <div className="max-h-[65vh] pr-2 space-y-4">
                    <Card className="max-h-full ">
                        <CardHeader>
                            <CardTitle className="flex items-center gap-2">
                                <div
                                    className="w-8 h-8 rounded-full flex items-center justify-center text-white text-sm font-bold"
                                    style={{
                                        backgroundColor:
                                            COLORS_NODES[empleado.rol as keyof typeof COLORS_NODES]?.color || "#999",
                                    }}
                                >
                                    {empleado.nombre.charAt(0)}
                                    {empleado.apellido.charAt(0)}
                                </div>
                                {empleado.nombre} {empleado.apellido}
                            </CardTitle>
                        </CardHeader>
                        <CardContent className="flex flex-col space-y-3">
                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <span className="font-medium">Rol:</span>
                                    <p className="text-muted-foreground">{empleado.rol}</p>
                                </div>
                                <div>
                                    <span className="font-medium">Departamento:</span>
                                    <p className="text-muted-foreground">{empleado.departamento}</p>
                                </div>
                                <div>
                                    <span className="font-medium">Email:</span>
                                    <p className="text-muted-foreground">{empleado.email}</p>
                                </div>
                            </div>
                            {empleado.relaciones.length > 0 && (
                                <div className={"overflow-y-auto"}>
                                    <span className="font-medium">Relaciones:</span>
                                    <div className= "max-h-[40vh] space-y-2 mt-2 overflow-y-auto">
                                        {empleado.relaciones.map((relacion, index) => {
                                            const r = relacion.tipo_relacion.split(":")[0].split(" ")[0].split("_")[0].toLowerCase().trim();

                                            const e = empleados?.get(relacion.id_empleado);

                                            if (!e) {
                                                return <React.Fragment key={relacion.id_empleado}></React.Fragment>
                                            }

                                            const nombreRelacionado = e ? `${e.nombre} ${e.apellido}` : "Desconocido";
                                            return (
                                                <div key={index} className="flex items-center justify-between p-2 bg-muted rounded">
                                                    <span>{nombreRelacionado}</span>
                                                    <div className="flex items-center gap-2">
                                                        <p>{r} Relacion</p>
                                                        <Badge
                                                            variant="outline"
                                                            style={{
                                                                borderColor: COLOR_RELACIONES[r as keyof typeof COLOR_RELACIONES]?.color || '#b1b1b1',
                                                                color: COLOR_RELACIONES[r as keyof typeof COLOR_RELACIONES]?.color || '#b1b1b1'
                                                            }}
                                                        />
                                                    </div>
                                                </div>
                                            );
                                        })}
                                    </div>
                                </div>
                            )}
                        </CardContent>
                    </Card>
                </div>
            )}
        </DialogContent>

    </Dialog>;
}