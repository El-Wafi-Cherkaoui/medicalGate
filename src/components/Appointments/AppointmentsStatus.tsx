import PassedSvg from "../svgs/PassedSvg";
import ScheduledSvg from "../svgs/ScheduledSvg";

export default function AppointmentsStatus({status}: {status: string}){
    return(
        <span className={`${status == "À venir" ? "appScheduled" : "appPassed"} status`}>
            {
            status != "À venir"
            ? <PassedSvg width="20px"/> 
            : <ScheduledSvg width="18px"/> 
            }
            {status}
        </span>
    )
}