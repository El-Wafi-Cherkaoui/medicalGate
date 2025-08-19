"use client"

import { useFilter } from "@/store/Filter"

export default function StatusFilter() {
    const {changeFilterAppointment} = useFilter()
    return(
        <div className="filter">
            <select name="filter" id="filterSelect" onChange={(e)=>{changeFilterAppointment(e.target.value)}}>
                <option value="Tous">Tous</option>
                <option value="À venir">À venir</option>
                <option value="Passés">Passés</option>
            </select>
        </div>
    )
}