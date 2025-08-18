import RecomndationSection from "@/components/Recomndations/RecomndationSection";
import BasicNotification from "@/components/Notifications/BasicNotification";
import { useThemeContext } from "@/providers/ThemeProvider";
import RecentAppointment from "@/components/Appointments/RecentAppointment";

// font-sans
export default function Home() {
  return (
      <>
      <BasicNotification title="Welcome back James !" content="It been 4 Days since your last visit ..." type="welcomeNotification"/>
      <RecentAppointment/>
      <RecomndationSection/>
      </>
  );
}
