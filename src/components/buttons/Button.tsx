export default function Button({text, style, callback} : {text: string,style: string, callback: ()=>void}) {
    return(
        <button className={`button ${style}`} onClick={callback}>
            {text}
        </button>
    )
}