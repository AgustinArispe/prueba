"use client"
import {PanelEmpleados} from "@/app/shared-frontend/panel-empleados";
import { EmployeeCard } from "@/app/shared-frontend/panel-empleados/card";
import {EmployeeCardSkeleton} from "@/app/shared-frontend/panel-empleados/skeleton";
import {getEmpleados, toEmpleadoReducido} from "@/lib/actions/perfiles/get/get_empleados_action";
import {useEffect, useState} from "react";

export default function EmpleadosDashboard() {

    const [loading, setLoading] = useState(true)
    const [employees, setEmployees] = useState<any[]>([]);

    useEffect(()=>{
        const fetchEmployees = async () => {
            try {
                const empleados = await getEmpleados();
                const empleadosConNombres = await Promise.all(empleados.map(toEmpleadoReducido));
                setEmployees(empleadosConNombres);
            } catch (error) {
                console.error("Error fetching employees:", error);
            } finally {
                setLoading(false);
            }
        };

        fetchEmployees().then(()=>{});
    },[])
    if (loading) {
        return <p>cargando</p>
    }

    return (
        <PanelEmpleados
            items={employees}
            isLoading={false}
            error={null}
            renderItem={(employee) => {

                // random number between 1 and 10
                const totalTasks = Math.floor(Math.random() * 10) + 1;

                // random number between 1 and 3
                const totalProjects = Math.floor(Math.random() * 3) + 1;

                return (
                    <EmployeeCard
                        name={employee.name}
                        avatar={employee.avatar}
                        roleLabel={employee.role}
                        totalProjects={totalProjects}
                        totalTasks={totalTasks}
                        href={`/perfil/${employee.id}`}
                    />
                );
            }}
            renderSkeleton={() => <EmployeeCardSkeleton />}
        />
    );
}