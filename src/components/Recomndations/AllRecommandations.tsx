"use client"
import { useEffect, useState } from "react"
import RecommandationList from "@/data/recomndationsList.json"
import { useFilter } from "@/store/Filter"
import { Recommandation } from "./Tip"
import RecomndationFilter from "./RecomndationFilter"

export default function AllRecommandations() {
    const [recommandationsList, setRecommandationsList] = useState<Recommandation[]>([])
    const {filterRecommandationsBy} = useFilter()

    useEffect(()=>{
        setRecommandationsList( 
            RecommandationList.filter((s)=>s.type == filterRecommandationsBy || filterRecommandationsBy == "All")
        )
    }, [filterRecommandationsBy])
    return(
        <div className="recommandations col-span-2 p-2 text-center fadeIn">
            <div className="recommandationsHeader">
                <h1>Les recommandation: </h1>
                <RecomndationFilter/>
            </div>
            <table className="recomndationsTable">
                <thead>
                    <tr>
                        <th>Catégories</th>
                        <th>recommandation</th>
                    </tr>
                </thead>
                <tbody>
                    {
                        recommandationsList.map((recommandations, key)=>{
                            if(filterRecommandationsBy == recommandations.type || filterRecommandationsBy == "All")
                            return(
                                <tr key={key}>
                                    <td>
                                        {recommandations.type}
                                    </td>
                                    <td>
                                        {recommandations.content}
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