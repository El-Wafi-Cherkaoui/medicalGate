"use client"

import { useFilter } from "@/store/Filter"
import RecommandationList from "@/data/recomndationsList.json"

export default function RecomndationFilter() {
    const {changeFilterRecommandation} = useFilter()
    return(
        <div className="filter">
            <select name="filter" id="filterSelect" onChange={(e)=>{changeFilterRecommandation(e.target.value)}}>
                <option value="Tous">Tous</option>
                {
                    [... new Set(RecommandationList.map((rec)=>rec.type))].map((recType, key)=>{
                        return(
                            <option value={recType} key={key}>{recType}</option>
                        )
                    })
                }
            </select>
        </div>
    )
}