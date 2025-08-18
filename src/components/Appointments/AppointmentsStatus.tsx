export default function AppointmentsStatus({status}: {status: string}){
    return(
        <span className={`${status == "À venir" ? "appScheduled" : "appPassed"} status`}>
            {status}
        </span>
    )
}