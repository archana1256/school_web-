import AdmissionsHero from "./AdmissionsHero";
import AdmissionProcess from "./AdmissionProcess";
import Eligibility from "./Eligibility";
import RequiredDocuments from "./RequiredDocuments";
import AdmissionEnquiry from "./AdmissionEnquiry";
import CampusVisit from "./CampusVisit";
import AdmissionFAQ from "./AdmissionFAQ";

export default function AdmissionsPage() {
  return (
    <main className="admissions-page">
      <AdmissionsHero />

      <AdmissionProcess />

      <Eligibility />

      <RequiredDocuments />

      <AdmissionEnquiry />

      <CampusVisit />

      <AdmissionFAQ />
    </main>
  );
}