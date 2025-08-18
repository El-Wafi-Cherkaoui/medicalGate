"use client"
import waterImg from "@p/water.png"
import Image from "next/image"
import recomndationsList from "@/data/recomndationsList.json"
import { useEffect, useState } from "react"
import Button from "../buttons/Button"
import RefreshTipBtn from "../buttons/RefreshTipBtn"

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
            <h1>Today's Health Recomndations : </h1>
            <div className="relative">
                <RefreshTipBtn callback={getRandomTip}/>
                <Image src={waterImg} width={50} height={50} alt="" className="tipImg"/>
                <p className="w-[15ch] text-[#212121bd]">{randomTodayTip.content}</p>
            </div>
            <span>{randomTodayTip.type}</span>
        </div>
    )
}