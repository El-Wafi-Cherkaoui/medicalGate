export default function Card({title, data}: {title: string, data: string[]}) {
    return(
        <div className="fadeIn">
            <h1 className="bg-[#1976D2] text-center text-amber-50 font-bold p-2 rounded">{title} :</h1>
            <ul className="p-4">
                {
                    data.map((item, key)=>{
                        return <li key={key}>{item}</li>
                    })
                }
            </ul>
        </div>
    )
}