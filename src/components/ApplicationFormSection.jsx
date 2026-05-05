import { useState } from "react";
import EducationSectionForm from "./EducationSectionForm";
import ExperienceSectionForm from "./ExperienceSectionForm";
import GeneralSectionForm from "./GeneralSectionForm";
import PreviewPage from "./PreviewPage"; // Import PreviewPage here

export default function ApplicationFormSection() {
  const [generalInfo, setGeneralInfo] = useState({ fullname: "", email: "", phoneNumber: "" });
  const [experienceInfo, setExperienceInfo] = useState({companyName: "", positionTitle: "", responsibility: "" })

  return (
    <div>
      <h1 className="text-center mb-4 text-3xl font-medium">CV Application Project</h1>
      <div className="flex p-6 gap-5"> {/* Wrap forms and preview in a flex container */}
        <GeneralSectionForm onSaveGeneralInfo={setGeneralInfo} />
        <EducationSectionForm />
        <ExperienceSectionForm onSaveExperienceInfo={setExperienceInfo} />
        <PreviewPage generalInfo={generalInfo} experienceInfo={experienceInfo} /> {/* Pass generalInfo to PreviewPage */}
      </div>
    </div>
  );
}