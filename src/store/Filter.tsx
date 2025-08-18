import {create} from "zustand"
interface FilterSlice {
    filteredBy : string
    changeFilter : (status : string)=> void
}
export const useFilter = create<FilterSlice>((set)=> {
    return {
        filteredBy: "All",
        changeFilter: (status) => set((state)=> ({
            filteredBy: state.filteredBy = status
        }))
    }}
)