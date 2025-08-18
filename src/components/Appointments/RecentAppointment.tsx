"use client"
import { useEffect, useState } from "react"
import apointmentsList from "@/data/Apointments.json"
import Button from "../buttons/Button"
export interface Appointement {
    date: string
    time: string
    doctor: string
    medecin: string
}
export default function RecentAppointment() {
    const [appointements, setAppointements] = useState<Appointement[]>([])
    useEffect(()=>{
        setAppointements(apointmentsList)
    }, [])
    return(
        <div className="recentAppointment">
            <h1>Recent Appointment: </h1>
            <table>
                <thead>
                    <tr>
                        <th>Date</th>
                        <th>Time</th>
                        <th>Doctor</th>
                        <th>Médecin</th>
                    </tr>
                </thead>
                <tbody>
                    <tr>
                        <td>
                            {appointements[0]?.date}
                        </td>
                        <td>
                            {appointements[0]?.time}
                        </td>
                        <td>
                            {appointements[0]?.doctor}
                        </td>
                        <td>
                            {appointements[0]?.medecin}
                        </td>
                    </tr>
                </tbody>
            </table>
            <div className="flex">
                <Button text="more" callback={()=>{}} style="w-full buttonStyle2" />
            </div>
        </div>
    )
}