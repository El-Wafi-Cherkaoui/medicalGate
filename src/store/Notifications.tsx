import {create} from "zustand"

interface NotificationSlice {
    welcomeNotification : boolean
    toggleWN : ()=> void
}
export const useNotification = create<NotificationSlice>((set)=> {
    return {
        welcomeNotification: true,
        toggleWN: () => set((state)=> ({
            welcomeNotification: state.welcomeNotification == true ? false : true
        }))
    }}
)