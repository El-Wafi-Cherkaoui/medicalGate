"use client";

import { useNotification } from "@/store/Notifications";
import { createContext, ReactNode, useContext, useEffect } from "react";


interface NotificationContextType {
    welcomeNotification : boolean
}
const NotificationContext = createContext<NotificationContextType>({welcomeNotification: true})

export default function NotificationProvider({children}: {children: ReactNode}){
    const {welcomeNotification} = useNotification()
    return(
        <NotificationContext.Provider value={{welcomeNotification}}>
            {children}
        </NotificationContext.Provider>
    )
}

export const useNotificationContext = () => useContext(NotificationContext)