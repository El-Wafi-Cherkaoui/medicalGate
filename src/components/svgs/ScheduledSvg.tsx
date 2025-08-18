export default function ScheduledSvg({color="currentColor", width="16px", height="auto"}) {
    return(
        <svg 
        width={width} height={height} viewBox="0 0 12 12" 
        xmlns="http://www.w3.org/2000/svg" fill={color}>
            <g id="SVGRepo_bgCarrier" strokeWidth="0"></g>
            <g id="SVGRepo_tracerCarrier" strokeLinecap="round" strokeLinejoin="round"></g>
            <g id="SVGRepo_iconCarrier"> 
                <path fillRule="evenodd" clipRule="evenodd" d="M6 12A6 6 0 106 0a6 6 0 000 12zm.75-9a.75.75 0 00-1.5 0v3.75H8a.75.75 0 000-1.5H6.75V3z" fill={color}></path> 
            </g>
        </svg>
    )
}