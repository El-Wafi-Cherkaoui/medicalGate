export default function Button({text, callback} : {text: string, callback: ()=>void}) {
    return(
        <button className="button" onClick={callback}>
            {text}
        </button>
    )
}