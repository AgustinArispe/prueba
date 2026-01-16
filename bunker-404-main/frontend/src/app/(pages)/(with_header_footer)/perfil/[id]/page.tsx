import React, {Suspense} from 'react';
import TeamMatesSection from "@/app/shared-frontend/empleabot_shared/perfil/team_mates_card";
import ProyectTaskSection from "@/app/shared-frontend/empleabot_shared/perfil/proyect_task_card";
import UserProfileSection from "@/app/shared-frontend/empleabot_shared/perfil/user_profile_card";
import ProyectsSection from "@/app/shared-frontend/empleabot_shared/perfil/proyects_card";
import {Spinner} from "@nextui-org/react";
import {empleadoToBaseProfile, getEmpleadoById} from "@/lib/actions/perfiles/id/get/get_empleado_base_action";
import {IBaseProfile} from "@/app/shared-frontend/empleabot_shared/perfil/definitions/IEmpleado";
import {getTeamMates} from "@/lib/actions/perfiles/id/get/get_team_mates_action";
import {getProyectTaskDataMock} from "@/lib/data/proyect_task";
import {getEmpleadoProyects} from "@/lib/actions/perfiles/id/get/get_empleado_proyects_action";

export default async function Home(
    {params}: { params: Promise<{ id: string }> }
) {

    const {id} = await params; // obtiene el parametro de la URL

    return <React.Fragment>
        {/* Main content */}
        <main className="flex-1 container mx-auto py-8 px-4">
            <h1 className="text-3xl font-bold mb-8 text-slate-900">Dashboard BUNKER 404</h1>
            {/* Usuario */}
            <Suspense fallback={<Spinner/>}>
                <UserProfile id={id}/>
            </Suspense>
            {/* Tareas del proyecto */}
            <Suspense fallback={<Spinner/>}>
                <ProyectTask />
            </Suspense>
            {/* Equipo */}
            <Suspense fallback={<Spinner/>}>
                <TeamMates id={id} />
            </Suspense>
            {/* Proyectos */}
            <Suspense fallback={<Spinner/>}>
                <Proyects id={id} />
            </Suspense>
        </main>
    </React.Fragment>
}

const UserProfile = async ({id} : {id:string}) =>{
    const userData : IBaseProfile =
        await empleadoToBaseProfile(
            (await getEmpleadoById(id))
        )
    return <UserProfileSection userData={userData}/>
}

const ProyectTask = async () =>{

    const projectTasks = await getProyectTaskDataMock();
    return <ProyectTaskSection projectTasks={projectTasks}/>

}

const TeamMates = async ({id} : {id: string}) =>{
    const teammate = await getTeamMates(id);
    return <TeamMatesSection teammates={teammate}/>
}

const Proyects = async ({id}: {id:string}) =>{

    const proyectos = await getEmpleadoProyects(id);
    return <ProyectsSection proyectos={proyectos}/>
}