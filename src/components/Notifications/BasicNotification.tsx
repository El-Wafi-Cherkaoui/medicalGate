"use client"

import { useNotification } from "@/store/Notifications"
import Button from "../buttons/Button"
import Image from "next/image"
import NotificationImg from "@p/pattern.png"

interface BasicNotification {
    title : string
    content : string
    type : "welcomeNotification" | "warningNotification" | "errorNotification"
}
export default function BasicNotification({title, content, type}: BasicNotification) {
    const {welcomeNotification, toggleWN} = useNotification()
    
    if(welcomeNotification){
        return(
            <div className="notificationBg">
                <div className={`notification fadeIn ${type}`}>
                    <Image className="absolute top-0 opacity-10 rotate-z-90" alt="" src={NotificationImg} width={1000}/>
                    <div className="flex justify-start w-full gap-2 z-20">
                        <h1 className="pt-2 text-2xl w-full p-1 text-amber-50 font-bold rounded-xl text-center">{title}</h1>
                    </div>
                    <div className="text-amber-50 w-full rounded z-50 text-center p-2">
                        <p className="p-1">{content}</p>
                        <Button text="I am back !" callback={toggleWN} style="buttonStyle1"/>
                    </div>
                </div>
            </div>
        )
    }
}