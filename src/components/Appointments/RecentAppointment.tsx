"use client"
import { useEffect, useState } from "react"
import apointmentsList from "@/data/Apointments.json"
import Button from "../buttons/Button"
import Link from "next/link"
export interface Appointement {
    date: string
    time: string
    doctor: string
    medecin: string
    speciality: string
    location: string
    status: string
}
export default function RecentAppointment() {
    const [appointements, setAppointements] = useState<Appointement[]>([])
    useEffect(()=>{
        setAppointements(apointmentsList)
    }, [])
    return(
        <div className="recentAppointment fadeIn">
            <div className="flex justify-between items-center">
            <h1>Recent Appointment: </h1>
                <Link href={"/rendez-vous"}>
                    <Button text="more" callback={()=>{}} style="w-fit buttonStyle2" />
                </Link>
            </div>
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
            
        </div>
    )
}