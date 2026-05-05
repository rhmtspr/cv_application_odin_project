import { useState } from "react";
import { ResetButton, SubmitButton } from "./Button";

export default function ExperienceSectionForm({ onSaveExperienceInfo }) {
  const [companyName, setCompanyName] = useState("");
  const [positionTitle, setPositionTitle] = useState("");
  const [responsibility, setResponsibility] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault(); // Prevent default form submission
    onSaveExperienceInfo({ companyName, positionTitle, responsibility });
  };

  const handleReset = () => {
    setCompanyName("");
    setPositionTitle("");
    setResponsibility("");
    onSaveExperienceInfo({ companyName: "", positionTitle: "", responsibility: "" }); // Clear preview as well
  };

  return (
    <form className="border border-gray-200 rounded-lg" onSubmit={handleSubmit}>
      <div className="p-4">
        <h2 className="text-xl font-medium">Experience section</h2>
      </div>
      <hr className="border-gray-200" />
      <div className="p-4">
        <div className="flex flex-col">
          <label htmlFor="companyName">Company Name</label>
          <input
            className="border border-gray-200 px-3 py-2 rounded-lg"
            type="text"
            name="companyName"
            id="companyName"
            value={companyName}
            onChange={(e) => setCompanyName(e.target.value)}
          />
        </div>
        <div className="flex flex-col mt-3">
          <label htmlFor="positionTitle">Position Title</label>
          <input
            className="border border-gray-200 px-3 py-2 rounded-lg"
            type="text"
            name="positionTitle"
            id="positionTitle"
            value={positionTitle}
            onChange={(e) => setPositionTitle(e.target.value)}
          />
        </div>
        <div className="flex flex-col mt-3">
          <label htmlFor="responsibility">Responsibility</label>
          <input
            className="border border-gray-200 px-3 py-2 rounded-lg"
            type="text"
            name="responsibility"
            id="responsibility"
            value={responsibility}
            onChange={(e) => setResponsibility(e.target.value)}
          />
        </div>
        <div className="flex gap-3 mt-3">
          <SubmitButton />
          <ResetButton onClick={handleReset} />
        </div>
      </div>
    </form>
  );
}