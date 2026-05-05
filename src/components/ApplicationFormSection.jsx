import { useState } from "react";
import EducationSection from "./EducationSection";
import ExperienceSection from "./ExperienceSection";
import GeneralSectionForm from "./GeneralSectionForm";
import PreviewPage from "./PreviewPage"; // Import PreviewPage here

export default function ApplicationFormSection() {
  const [generalInfo, setGeneralInfo] = useState({ fullname: "", email: "", phoneNumber: "" });

  return (
    <div>
      <h1 className="text-center mb-4 text-3xl font-medium">CV Application Project</h1>
      <div className="flex p-6 gap-5"> {/* Wrap forms and preview in a flex container */}
        <GeneralSectionForm onSaveGeneralInfo={setGeneralInfo} />
        <EducationSection />
        <ExperienceSection />
        <PreviewPage generalInfo={generalInfo} /> {/* Pass generalInfo to PreviewPage */}
      </div>
    </div>
  );
}