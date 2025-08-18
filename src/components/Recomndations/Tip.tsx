import waterImg from "@p/water2.png"
import Image from "next/image"
interface Props {
    tip: {
        content : string
        type : string
    }
}
export default function Tip({tip}: Props) {
    return(
        <div className="tip">
            <h1>Today's Health Recomndations : </h1>
            <div>
                <Image src={waterImg} width={50} height={50} alt="" className="tipImg"/>
                <p>{tip.content}</p>
            </div>
            <span>{tip.type}</span>
        </div>
    )
}