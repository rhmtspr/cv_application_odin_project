export default function PreviewPage({ generalInfo, educationInfo, experienceInfo }) {
  return (
    <div className="w-full border border-gray-200 rounded-xl">
      <h2 className="py-4 text-center text-2xl font-medium">Preview Page</h2>
      <hr className="border-gray-200" />
      <div className="p-10">
        <div>
          <p className="text-center text-xl font-medium">{generalInfo.fullname}</p>
          <div className="flex gap-1 justify-center">
          <p>Email: {generalInfo.email}</p>
          |
          <p>Phone Number: {generalInfo.phoneNumber}</p>
          </div>
        </div>
        <hr className="border-2 border-gray-900 my-2" />
        <div>
          <h4 className="text-lg font-medium">Education</h4>
          <p>School Name: {educationInfo.schoolName}</p>
          <p>Study Program: {educationInfo.studyProgram}</p>
          <p>Date of Study: {educationInfo.dateOfStudy}</p>
        </div>
        <hr className="border-2 border-gray-900 my-2" />
        <div>
          <h4 className="text-lg font-medium">Experience</h4>
          <p>Company Name: {experienceInfo.companyName}</p>
          <p>Position Title: {experienceInfo.positionTitle}</p>
          <p>Responsibility: {experienceInfo.responsibility}</p>
        </div>
      </div>
    </div>
  );
}