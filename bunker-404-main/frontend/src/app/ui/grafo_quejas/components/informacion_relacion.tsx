"use client";
import {Card, CardContent, CardHeader, CardTitle} from "@/components/ui/card";
import {Badge} from "@/components/ui/badge";
import {getRelationColor} from "@/app/ui/grafo_quejas/controller/dialog_arcos_definitions";
import {useEffect, useState} from "react";
import {getRelacionBetween} from "@/lib/actions/perfiles/id/[id_empleado_2]/get/getRelacionBetweenActions";

export const InformacionRelacionCard = ({idEmpleado1, idEmpleado2}: { idEmpleado1:string, idEmpleado2:string }) => {

    const [tipoRelacion, setTipoRelacion] = useState<{
        tipo: string;
        contexto: string;
    } | undefined>(undefined)

    useEffect(()=>{
        (async ()=>{
            const tipoRelacionFetch = await getRelacionBetween(idEmpleado1, idEmpleado2);
            setTipoRelacion(tipoRelacionFetch);
        })()
    }, [idEmpleado1, idEmpleado2])

    if (!tipoRelacion) {
        return <div className="text-center py-8 text-muted-foreground">
            <Badge variant="secondary" className="mb-2">Cargando información de la relación...</Badge>
            <p>Por favor, espera mientras se carga la información.</p>
        </div>
    }

    return <Card>
        <CardHeader>
            <CardTitle className="text-lg flex items-center gap-2">
                Descripción de la Relación
                <Badge
                    variant="outline"
                    style={{
                        borderColor: getRelationColor(tipoRelacion.tipo),
                        color: getRelationColor(tipoRelacion.tipo),
                    }}
                >
                    {tipoRelacion.tipo}
                </Badge>
            </CardTitle>
        </CardHeader>
        <CardContent>
            <div className="space-y-3">
                <div>
                    <span className="font-medium text-sm text-muted-foreground">Tipo de Relación:</span>
                    <p className="font-medium capitalize">{tipoRelacion.tipo}</p>
                </div>
                <div>
                    <span className="font-medium text-sm text-muted-foreground">Contexto:</span>
                    <p className="text-sm leading-relaxed">{tipoRelacion.contexto}</p>
                </div>
            </div>
        </CardContent>
    </Card>
}
