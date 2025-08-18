import NnutritionSvg from "../svgs/NutritionSvg"
import PhysicalSvg from "../svgs/PhysicalSvg"
import SleepSvg from "../svgs/SleepSvg"

export default function RecomndationSvgChoice({type}: {type: string}) {
    if(type == "Nutrition"){
        return <NnutritionSvg height="32px"/>
    }
    else if(type == "Sommeil"){
        return(
            <SleepSvg height="28px"/>
        )
    }
    else if (type == "Activité physique"){
        return(
            <PhysicalSvg height="38px"/>
        )
    }
}