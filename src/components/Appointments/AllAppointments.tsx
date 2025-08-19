"use client"
import { useEffect, useState } from "react"
import appointementsList from "@/data/Apointments.json"
import { Appointement } from "./RecentAppointment"
import AppointmentsStatus from "./AppointmentsStatus"
import StatusFilter from "./StatusFilter"
import { useFilter } from "@/store/Filter"

export default function AllAppointments() {
    const [orderedAppointements, setOrderedAppointements] = useState<Appointement[]>([])
    const {filterAppointmentBy} = useFilter()

    useEffect(()=>{
        setOrderedAppointements( 
            appointementsList.sort((a, b) => {
                return -(new Date(a.date).getTime() - new Date(b.date).getTime())
            })
        )
    }, [])
    return(
        <div className="recentAppointment col-span-2 p-2 text-center fadeIn">
            <div className="appointmentsHeader">
                <h1>Mes rendez-vous:</h1>
                <StatusFilter/>
            </div>
            <table>
                <thead>
                    <tr>
                        <th>Date</th>
                        <th>Heure</th>
                        <th>Spécialité</th>
                        <th>Médecin</th>
                        <th>Lieu</th>
                        <th>Statut</th>
                    </tr>
                </thead>
                <tbody className="space-y-4">
                    {
                        orderedAppointements.map((appointement, key)=>{
                            if(filterAppointmentBy == appointement.status || filterAppointmentBy == "Tous")
                            return(
                                <tr key={key} className=" w-full border-4 border-transparent">
                                    <td>
                                        {appointement.date}
                                    </td>
                                    <td>
                                        {appointement.time}
                                    </td>
                                    <td>
                                        {appointement.speciality}
                                    </td>
                                    <td>
                                        {appointement.medecin}
                                    </td>
                                    <td>
                                        {appointement.location}
                                    </td>
                                    <td>
                                        <AppointmentsStatus status={appointement.status}/>
                                    </td>
                                </tr>
                            )
                        })
                    }
                </tbody>
            </table>
        </div>
    )
}