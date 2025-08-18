import Card from "@/components/Dossier/Card";
import dossierData from "@/data/dossier.json"
export default function dossier() {
    return(
        <>
        <Card title="Antécédents médicaux" data={dossierData.antecedentsMedicaux}/>
        <Card title="Allergies" data={dossierData.Allergies}/>
        <Card title="Traitements" data={dossierData.Traitements}/>
        </>
    )
}