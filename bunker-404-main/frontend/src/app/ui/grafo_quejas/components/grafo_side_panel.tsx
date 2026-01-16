"use client"

import React, {useLayoutEffect} from "react"
import {Card, CardContent, CardDescription, CardHeader, CardTitle} from "@/components/ui/card"
import {Button} from "@/components/ui/button"
import {Badge} from "@/components/ui/badge"
import {Checkbox} from "@/components/ui/checkbox"
import {Separator} from "@/components/ui/separator"
import {ScrollArea} from "@/components/ui/scroll-area"
import {Slider} from "@/components/ui/slider"
import {
    Filter,
    Users,
    Building2,
    ArrowRight,
    ArrowLeft,
    UserX,
    TrendingUp,
    TrendingDown,
    RotateCcw,
    AlertTriangle,
    Heart,
} from "lucide-react"
import {TFilterOptions, TStatsGenerales} from "@/app/ui/grafo_quejas/controller/types";
import {useEffect, useState} from "react";
import {useDebounce} from "use-debounce";
import {resizeHandler} from "@/lib/utils";
import {IEmpleado} from "@/lib/definitions/Empleado";
import {handlerData} from "@/app/ui/grafo_quejas/controller/handler_data";

export function GrafoSidePanel({empleados, filters, setFilters} : {
    empleados: IEmpleado[],
    filters: TFilterOptions,
    setFilters: React.Dispatch<React.SetStateAction<TFilterOptions>>
}) {

    const [stats, setStats] = useState<TStatsGenerales>({
        total: 0,
        countFiltered: 0,
        countIsolated: 0,
        countHighConflict: 0,
        countHighPositive: 0,
        countOnlyOutgoing: 0,
        countOnlyIncoming: 0,
        equipos: {},
    })

    useEffect(() => {
        (async () => {
            const statsResponse = await handlerData(empleados)
            setStats(statsResponse)
        })()
    }, [empleados]);

    const [availableHeight, setAvailableHeight] = useState<number | null>(null)
    // Mide el DOM después del render
    useEffect(() => {
        window.addEventListener('resize', resizeHandler)
        setAvailableHeight(resizeHandler())
    }, [])

    const updateFiltersState = (newFilters: Partial<TFilterOptions>) => {
        setFilters((prev) => ({
            ...prev,
            ...newFilters
        }))
    }



    return (
        <Card className={`w-80 max-h-[${availableHeight}px]`}>
            <CardHeader className="pb-3">
                <CardTitle className="text-lg flex items-center gap-2">
                    <Filter className="h-5 w-5"/>
                    Filtros del Grafo
                </CardTitle>
                <CardDescription>Filtra empleados y relaciones según diferentes criterios</CardDescription>
            </CardHeader>

            <ScrollArea
                        style={{
                            height: availableHeight ? `${availableHeight - 200}px` : 'auto',
                        }}
            >
                <CardContent className="space-y-6">
                    {/* Estadísticas rápidas */}
                    <div className="space-y-2">
                        <h4 className="font-medium text-sm">Estadísticas</h4>
                        <div className="grid grid-cols-2 gap-2 text-xs">
                            <div className="flex justify-between">
                                <span>Total:</span>
                                <Badge variant="outline">{stats.total}</Badge>
                            </div>
                            <div className="flex justify-between">
                                <span>Filtrados:</span>
                                <Badge variant="default">{stats.countFiltered}</Badge>
                            </div>
                            <div className="flex justify-between">
                                <span>Aislados:</span>
                                <Badge variant="secondary">{stats.countIsolated}</Badge>
                            </div>
                            <div className="flex justify-between">
                                <span>Alto conflicto:</span>
                                <Badge variant="destructive">{stats.countHighConflict}</Badge>
                            </div>
                        </div>
                    </div>

                    <Separator/>

                    {/* Filtro por departamentos */}
                    <div className="space-y-3">
                        <div className="flex items-center gap-2">
                            <Building2 className="h-4 w-4"/>
                            <h4 className="font-medium text-sm">Departamentos</h4>
                        </div>
                        <div className="space-y-2">
                            {
                                Object.entries(stats.equipos).map(([key, value]) => {

                                    return (
                                        <div key={key} className="flex items-center space-x-2">
                                            <Checkbox
                                                id={key}
                                                checked={filters.departments?.includes(key) || false}
                                                onCheckedChange={(checked) => {
                                                    const newDepts = checked
                                                        ? [...filters.departments || [], key]
                                                        : filters.departments?.filter((d) => d !== key) || []
                                                    updateFiltersState({departments: newDepts})
                                                }}
                                            />
                                            <label htmlFor={value.nombre} className="text-sm flex-1 cursor-pointer">
                                                {value.nombre}
                                            </label>
                                            <Badge variant="outline" className="text-xs">
                                                {value.cantidad}
                                            </Badge>
                                        </div>
                                    )
                                })
                            }
                        </div>
                    </div>

                    <Separator/>

                    {/* Filtros por tipo de conexión */}
                    <div className="space-y-3">
                        <div className="flex items-center gap-2">
                            <Users className="h-4 w-4"/>
                            <h4 className="font-medium text-sm">Tipo de Conexiones</h4>
                        </div>
                        <div className="space-y-2">
                            <div className="flex items-center space-x-2">
                                <Checkbox
                                    id="isolated"
                                    checked={filters.isolated}
                                    onCheckedChange={(checked) => updateFiltersState({isolated: checked})}
                                />
                                <label htmlFor="isolated" className="text-sm flex-1 cursor-pointer flex items-center gap-2">
                                    <UserX className="h-3 w-3"/>
                                    Sin relaciones
                                </label>
                                <Badge variant="secondary" className="text-xs">
                                    {stats.countIsolated}
                                </Badge>
                            </div>

                            <div className="flex items-center space-x-2">
                                <Checkbox
                                    id="onlyOutgoing"
                                    checked={filters.onlyOutgoing}
                                    onCheckedChange={(checked) => updateFiltersState({onlyOutgoing: checked})}
                                />
                                <label htmlFor="onlyOutgoing" className="text-sm flex-1 cursor-pointer flex items-center gap-2">
                                    <ArrowRight className="h-3 w-3"/>
                                    Solo salientes
                                </label>
                                <Badge variant="secondary" className="text-xs">
                                    {stats.countOnlyOutgoing}
                                </Badge>
                            </div>

                            <div className="flex items-center space-x-2">
                                <Checkbox
                                    id="onlyIncoming"
                                    checked={filters.onlyIncoming}
                                    onCheckedChange={(checked) => updateFiltersState({onlyIncoming: checked.valueOf})}
                                />
                                <label htmlFor="onlyIncoming" className="text-sm flex-1 cursor-pointer flex items-center gap-2">
                                    <ArrowLeft className="h-3 w-3"/>
                                    Solo entrantes
                                </label>
                                <Badge variant="secondary" className="text-xs">
                                    {stats.countOnlyIncoming}
                                </Badge>
                            </div>
                        </div>
                    </div>

                    <Separator/>

                    {/* Filtros por relaciones positivas */}
                    <div className="space-y-3">
                        <div className="flex items-center gap-2">
                            <Heart className="h-4 w-4 text-green-500"/>
                            <h4 className="font-medium text-sm">Relaciones Positivas</h4>
                        </div>
                        <div className="space-y-3">
                            <div>
                                <div className="flex justify-between text-xs mb-2">
                                    <span>Mínimo: {filters.minPositive}</span>
                                    <span>Máximo: {filters.maxPositive}</span>
                                </div>
                                <Slider
                                    defaultValue={[filters.minPositive || 0]}
                                    onValueChange={([value]) => updateFiltersState({minPositive: value})}
                                    max={10}
                                    step={1}
                                    className="mb-2"
                                />
                                <Slider
                                    defaultValue={[filters.maxPositive || 10]}
                                    onValueChange={([value]) => updateFiltersState({maxPositive: value})}
                                    max={10}
                                    step={1}
                                />
                            </div>
                            <div className="text-xs text-muted-foreground">Incluye: buena, profesional, colaborativa, mentoring</div>
                        </div>
                    </div>

                    <Separator/>

                    {/* Filtros por relaciones negativas */}
                    <div className="space-y-3">
                        <div className="flex items-center gap-2">
                            <AlertTriangle className="h-4 w-4 text-red-500"/>
                            <h4 className="font-medium text-sm">Relaciones Negativas</h4>
                        </div>
                        <div className="space-y-3">
                            <div>
                                <div className="flex justify-between text-xs mb-2">
                                    <span>Mínimo: {filters.minNegative}</span>
                                    <span>Máximo: {filters.maxNegative}</span>
                                </div>
                                <Slider
                                    defaultValue={[filters.minNegative || 0]}
                                    onValueChange={([value]) => updateFiltersState({minNegative: value})}
                                    max={10}
                                    step={1}
                                    className="mb-2"
                                />
                                <Slider
                                    defaultValue={[filters.maxNegative || 10]}
                                    onValueChange={([value]) => updateFiltersState({maxNegative: value})}
                                    max={10}
                                    step={1}
                                />
                            </div>
                            <div className="text-xs text-muted-foreground">Incluye: tensa, conflictiva, hostil</div>
                        </div>
                    </div>

                    <Separator/>

                    {/* Análisis de conflictos */}
                    <div className="space-y-3">
                        <h4 className="font-medium text-sm">Análisis de Conflictos</h4>
                        <div className="space-y-2">
                            <div className="flex justify-between items-center">
                <span className="text-sm flex items-center gap-2">
                  <TrendingDown className="h-3 w-3 text-red-500"/>
                  Alto conflicto (2+ neg.)
                </span>
                                <Badge variant="destructive">{stats.countHighConflict}</Badge>
                            </div>
                            <div className="flex justify-between items-center">
                <span className="text-sm flex items-center gap-2">
                  <TrendingUp className="h-3 w-3 text-green-500"/>
                  Muy positivo (3+ pos.)
                </span>
                                <Badge variant="default">{stats.countHighPositive}</Badge>
                            </div>
                        </div>
                    </div>

                    {/* Botón para limpiar filtros */}
                    <Button variant="outline" onClick={()=>{}} className="w-full">
                        <RotateCcw className="h-4 w-4 mr-2"/>
                        Limpiar Filtros
                    </Button>
                </CardContent>
            </ScrollArea>
        </Card>
    )
}
