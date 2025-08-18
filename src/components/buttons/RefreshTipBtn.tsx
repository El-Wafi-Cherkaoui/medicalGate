import RefreshSvg from "../svgs/RefreshSvg";

export default function RefreshTipBtn({callback}: {callback: ()=>void}){
    return(
        <button className="cursor-pointer w-fit buttonStyle2 rounded-2xl p-1 m-1" onClick={callback}>
            <RefreshSvg width="16px"/>
        </button>
    )
}