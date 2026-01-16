"use client";
import React from 'react';
import {Badge} from "@/components/ui/badge";
import {Card, CardContent, CardDescription, CardHeader, CardTitle} from "@/components/ui/card";
import {AlertCircle, AlertTriangle, Calendar, Filter, Search, Users} from "lucide-react";
import {Input} from "@/components/ui/input";
import {Select, SelectContent, SelectItem, SelectTrigger, SelectValue} from "@/components/ui/select";
import {Button} from "@/components/ui/button";
import {Accordion, AccordionContent, AccordionItem, AccordionTrigger} from "@/components/ui/accordion";
import {usePathname, useRouter, useSearchParams} from "next/navigation";
import {QuejaWithEmisorReceptor} from "@/lib/definitions/Queja";

export const ListaQuejas = ({quejas}: {
    quejas: QuejaWithEmisorReceptor[],
}) => {

    const searchParams = useSearchParams();
    const pathname = usePathname();
    const {replace} = useRouter();

    const tipoFiltro = searchParams.get('tipo') || "todos";
    const searchTerm = searchParams.get('query') || "";

    const handleSearch = (term: string) => {
        const param = new URLSearchParams(searchParams);
        if (term) {
            param.set('query', term);
        } else {
            param.delete('query');
        }

        replace(`${pathname}?${param.toString()}`);
    }
    const handleTipoFiltro = (tipo: string) => {
        const param = new URLSearchParams(searchParams);
        if (tipo !== "todos") {
            param.set('tipo', tipo);
        } else {
            param.delete('tipo');
        }

        replace(`${pathname}?${param.toString()}`);
    }

    const handleLimpiarFiltros = () => {
        const param = new URLSearchParams(searchParams);
        param.delete('query');
        param.delete('tipo');
        replace(`${pathname}?${param.toString()}`);
    }

    return <React.Fragment>
        <div className="p-6 h-screen flex flex-col">
            <div className="flex justify-between items-center mb-6">
                <h1 className="text-3xl font-bold">Gestión de Quejas</h1>
                <Badge variant="outline" className="px-3 py-1">
                    Total: {quejas.length} quejas
                </Badge>
            </div>

            {/* Filtros - Fijos en la parte superior */}
            <Card className="mb-6">
                <CardHeader className="pb-3">
                    <CardTitle className="text-lg flex items-center">
                        <Filter className="h-5 w-5 mr-2"/>
                        Filtros
                    </CardTitle>
                    <CardDescription>Refina la lista de quejas según tus criterios</CardDescription>
                </CardHeader>
                <CardContent>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        <div className="relative">
                            <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground"/>
                            <Input
                                placeholder="Buscar por texto, remitente o destinatario..."
                                className="pl-8"
                                defaultValue={searchTerm}
                                onChange={(e) => handleSearch(e.target.value)}
                            />
                        </div>
                        <Select value={tipoFiltro} onValueChange={handleTipoFiltro}>
                            <SelectTrigger>
                                <SelectValue placeholder="Filtrar por tipo"/>
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value="todos">Todos los tipos</SelectItem>
                                <SelectItem value="Comunicación">Comunicación</SelectItem>
                                <SelectItem value="Desempeño">Desempeño</SelectItem>
                                <SelectItem value="Liderazgo">Liderazgo</SelectItem>
                                <SelectItem value="Comportamiento">Comportamiento</SelectItem>
                                <SelectItem value="Colaboración">Colaboración</SelectItem>
                            </SelectContent>
                        </Select>
                        <Button
                            variant="outline"
                            onClick={handleLimpiarFiltros}
                        >
                            Limpiar filtros
                        </Button>
                    </div>
                </CardContent>
            </Card>

            {/* Lista de quejas con acordeón - Con scroll interno */}
            <div className="flex-grow overflow-hidden">
                <div className="h-full overflow-y-auto pr-2">
                    <Accordion type="single" collapsible className="space-y-4">
                        {quejas.length > 0 ? (
                            quejas.map((queja) => (
                                <AccordionItem key={queja.id} value={queja.id} className="border rounded-lg">
                                    <AccordionTrigger className="px-4 py-2 hover:no-underline">
                                        <div className="flex flex-col md:flex-row md:items-center w-full text-left">
                                            <div className="flex-grow">
                                                <div className="flex items-center">
                                                    <Badge className="mr-2" variant={"destructive"}>
                                                        {queja.remitente.nombre} {queja.remitente.apellido}
                                                    </Badge>
                                                    <span className="mx-2">→</span>
                                                    <Badge className="mr-2" variant={"outline"}>
                                                        {queja.destinatario.nombre} {queja.destinatario.apellido}
                                                    </Badge>
                                                </div>
                                                <p className="text-sm text-muted-foreground mt-1 line-clamp-1">{queja.texto}</p>
                                            </div>
                                            <div className="flex items-center mt-2 md:mt-0">
                                                <Badge variant="secondary" className="mr-2">
                                                    {queja.tipo}
                                                </Badge>
                                                <span className="text-xs text-muted-foreground flex items-center">
                          <Calendar className="h-3 w-3 mr-1"/>
                                                    {new Date(queja.fecha_creacion).toLocaleDateString()}
                        </span>
                                            </div>
                                        </div>
                                    </AccordionTrigger>
                                    <AccordionContent className="px-4 pb-4">
                                        <div className="space-y-4">
                                            <div>
                                                <h4 className="font-medium mb-2">Detalle de la queja:</h4>
                                                <p className="text-sm">{queja.texto}</p>
                                            </div>

                                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                                <Card>
                                                    <CardHeader className="py-3">
                                                        <CardTitle className="text-sm font-medium">Información adicional</CardTitle>
                                                    </CardHeader>
                                                    <CardContent className="py-2">
                                                        <div className="space-y-2 text-sm">
                                                            <div className="flex items-center">
                                                                <Users className="h-4 w-4 mr-2 text-muted-foreground"/>
                                                                <span>Trabajan en el mismo equipo</span>
                                                            </div>
                                                            <div className="flex items-center">
                                                                <AlertTriangle className="h-4 w-4 mr-2 text-muted-foreground"/>
                                                                <span>Existe historial previo de quejas</span>
                                                            </div>
                                                        </div>
                                                    </CardContent>
                                                </Card>

                                                <Card>
                                                    <CardHeader className="py-3">
                                                        <CardTitle className="text-sm font-medium">Análisis</CardTitle>
                                                    </CardHeader>
                                                    <CardContent className="py-2">
                                                        <div className="space-y-2 text-sm">

                                                                <div className="flex items-center">
                                                                    <AlertCircle className="h-4 w-4 mr-2 text-red-500"/>
                                                                    <span>El remitente genera quejas frecuentemente</span>
                                                                </div>
                                                                <div className="flex items-center">
                                                                    <AlertCircle className="h-4 w-4 mr-2 text-red-500"/>
                                                                    <span>El destinatario recibe quejas frecuentemente</span>
                                                                </div>
                                                            <div className="mt-2">
                                                                <span className="font-medium block mb-1">Emociones detectadas:</span>
                                                                <div className="flex flex-wrap gap-2">
                                                                    {queja.emociones.map((emocion, index) => (
                                                                        <Badge key={index} variant="outline">
                                                                            {emocion}
                                                                        </Badge>
                                                                    ))}
                                                                </div>
                                                            </div>
                                                        </div>
                                                    </CardContent>
                                                </Card>
                                            </div>

                                            <div>
                                                <h4 className="font-medium mb-2">Conflictos identificados:</h4>
                                                <div className="flex flex-wrap gap-2">
                                                    {queja.conflictos.map((conflicto, index) => (
                                                        <Badge key={index} variant="secondary">
                                                            {conflicto}
                                                        </Badge>
                                                    ))}
                                                </div>
                                            </div>

                                            <div className="flex justify-end space-x-2">
                                                <Button variant="outline" size="sm">
                                                    Marcar como revisada
                                                </Button>
                                                <Button size="sm">Programar seguimiento</Button>
                                            </div>
                                        </div>
                                    </AccordionContent>
                                </AccordionItem>
                            ))
                        ) : (
                            <div className="text-center py-8">
                                <p className="text-muted-foreground">No se encontraron quejas con los filtros aplicados</p>
                            </div>
                        )}
                    </Accordion>
                </div>
            </div>
        </div>
    </React.Fragment>
}