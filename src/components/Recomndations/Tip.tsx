"use client"
import recomndationsList from "@/data/recomndationsList.json"
import { useEffect, useState } from "react"
import RefreshTipBtn from "../buttons/RefreshTipBtn"
import RecomndationSvgChoice from "./RecomndationSvgChoice"

export interface Recommandation {
    content: string
    type: string
}
export default function Tip() {
    const [randomTodayTip, setRandomTodayTip] = useState<Recommandation>({
        content: "",
        type: ""
    }) 
    function getRandomTip(){
        const randomIndex = Math.floor(Math.random() * recomndationsList.length)
        setRandomTodayTip(recomndationsList[randomIndex])
    }
    useEffect(()=>{
        getRandomTip()
    },[])
    return(
        <div className="tip">
            <h1> Recommandations santé du jour: </h1>
            <div className="relative">
                <RecomndationSvgChoice type={randomTodayTip.type}/>
                <p className="w-[20ch] text-[#212121bd] !text-sm ">{randomTodayTip.content}</p>
                <RefreshTipBtn callback={getRandomTip}/>
            </div>
            <span>{randomTodayTip.type}</span>
        </div>
    )
}