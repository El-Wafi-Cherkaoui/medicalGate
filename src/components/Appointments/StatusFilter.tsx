"use client"

import { useFilter } from "@/store/Filter"

export default function StatusFilter() {
    const {filteredBy, changeFilter} = useFilter()
    return(
        <div className="filter">
            {filteredBy}<br/>
            <select name="filter" id="filterSelect" onChange={(e)=>{changeFilter(e.target.value)}}>
                <option value="All">All</option>
                <option value="À venir">À venir</option>
                <option value="Passés">Passés</option>
            </select>
        </div>
    )
}