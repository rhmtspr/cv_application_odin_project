import { useState } from "react";
import { ResetButton, SubmitButton } from "./Button";

export default function EducationSectionForm({ onSaveEducationInfo }) {
  const [schoolName, setSchoolName] = useState("");
  const [studyProgram, setStudyProgram] = useState("");
  const [dateOfStudy, setDateOfStudy] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault(); // Prevent default form submission
    onSaveEducationInfo({ schoolName, studyProgram, dateOfStudy });
  };

  const handleReset = () => {
    setSchoolName("");
    setStudyProgram("");
    setDateOfStudy("");
    onSaveEducationInfo({ schoolName: "", studyProgram: "", dateOfStudy: "" }); // Clear preview as well
  };

  return (
    <form className="border border-gray-200 rounded-lg" onSubmit={handleSubmit}>
      <div className="p-4">
        <h2 className="text-xl font-medium">Education section</h2>
      </div>
      <hr className="border-gray-200" />
      <div className="p-4">
        <div className="flex flex-col">
          <label htmlFor="schoolName">School Name</label>
          <input
            className="border border-gray-200 px-3 py-2 rounded-lg"
            type="text"
            name="schoolName"
            id="schoolName"
            value={schoolName}
            onChange={(e) => setSchoolName(e.target.value)}
          />
        </div>
        <div className="flex flex-col mt-3">
          <label htmlFor="studyProgram">Study Program</label>
          <input
            className="border border-gray-200 px-3 py-2 rounded-lg"
            type="text"
            name="studyProgram"
            id="studyProgram"
            value={studyProgram}
            onChange={(e) => setStudyProgram(e.target.value)}
          />
        </div>
        <div className="flex flex-col mt-3">
          <label htmlFor="dateOfStudy">Date Of Study</label>
          <input
            className="border border-gray-200 px-3 py-2 rounded-lg"
            type="text"
            name="dateOfStudy"
            id="dateOfStudy"
            value={dateOfStudy}
            onChange={(e) => setDateOfStudy(e.target.value)}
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