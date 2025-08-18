import {create} from "zustand"
interface FilterSlice {
    filterAppointmentBy : string
    filterRecommandationsBy : string
    changeFilterAppointment : (status : string)=> void
    changeFilterRecommandation : (status : string)=> void
}
export const useFilter = create<FilterSlice>((set)=> {
    return {
        filterAppointmentBy: "All",
        filterRecommandationsBy: "All",
        changeFilterAppointment: (status) => set((state)=> ({
            filterAppointmentBy: state.filterAppointmentBy = status
        })),
        changeFilterRecommandation: (status) => set((state)=> ({
            filterRecommandationsBy: state.filterRecommandationsBy = status
        }))

    }}
)