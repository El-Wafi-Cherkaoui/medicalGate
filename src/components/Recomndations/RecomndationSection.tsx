import recomndationsList from "@/data/recomndationsList.json"
import Tip from "./Tip"
export default function RecomndationSection(){
    const randomIndex = Math.floor(Math.random() * recomndationsList.length)
    const todayTip = recomndationsList[randomIndex]
    return(
        <section className="recomndation">
            <Tip tip={todayTip}/>
        </section>
    )
}