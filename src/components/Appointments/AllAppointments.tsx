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
        <div className="recentAppointment col-span-2 p-2 text-center">
            <div className="flex justify-between">
                <h1 className="text-xl underline">My Appointments: </h1>
                <StatusFilter/>
            </div>
            <table>
                <thead>
                    <tr>
                        <th>Date</th>
                        <th>Time</th>
                        <th>Doctor</th>
                        <th>Speciality</th>
                        <th>Médecin</th>
                        <th>Location</th>
                        <th>Status</th>
                    </tr>
                </thead>
                <tbody className="space-y-4">
                    {
                        orderedAppointements.map((appointement, key)=>{
                            if(filterAppointmentBy == appointement.status || filterAppointmentBy == "All")
                            return(
                                <tr key={key} className=" w-full border-4 border-transparent">
                                    <td>
                                        {appointement.date}
                                    </td>
                                    <td>
                                        {appointement.time}
                                    </td>
                                    <td>
                                        {appointement.doctor}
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