export default function PreviewPage({ generalInfo, experienceInfo }) {
  return (
    <div className="w-full border border-gray-200 rounded-xl">
      <h2 className="py-4 text-center text-2xl font-medium">Preview Page</h2>
      <hr className="border-gray-200" />
      <div>
        <p>Full Name: {generalInfo.fullname}</p>
        <p>Email: {generalInfo.email}</p>
        <p>Phone Number: {generalInfo.phoneNumber}</p>
      </div>
      <div>
        <p>Company Name: {experienceInfo.companyName}</p>
        <p>Position Title: {experienceInfo.positionTitle}</p>
        <p>Responsibility: {experienceInfo.responsibility}</p>
      </div>
    </div>
  );
}