import { useState } from "react";
import { ResetButton, SubmitButton } from "./Button";

export default function GeneralSectionForm({ onSaveGeneralInfo }) {
  const [fullname, setFullname] = useState("");
  const [email, setEmail] = useState("");
  const [phoneNumber, setPhoneNumber] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault(); // Prevent default form submission
    onSaveGeneralInfo({ fullname, email, phoneNumber });
  };

  const handleReset = () => {
    setFullname("");
    setEmail("");
    setPhoneNumber("");
    onSaveGeneralInfo({ fullname: "", email: "", phoneNumber: "" }); // Clear preview as well
  };

  return (
    <form className="border border-gray-200 rounded-lg" onSubmit={handleSubmit}>
      <div className="p-4">
        <h2 className="text-xl font-medium">General section</h2>
      </div>
      <hr className="border-gray-200" />
      <div className="p-4">
        <div className="flex flex-col">
          <label htmlFor="fullname">Full Name</label>
          <input
            className="border border-gray-200 px-3 py-2 rounded-lg"
            type="text"
            name="fullname"
            id="fullname"
            value={fullname}
            onChange={(e) => setFullname(e.target.value)}
          />
        </div>
        <div className="flex flex-col mt-3">
          <label htmlFor="email">Email</label>
          <input
            className="border border-gray-200 px-3 py-2 rounded-lg"
            type="email"
            name="email"
            id="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </div>
        <div className="flex flex-col mt-3">
          <label htmlFor="phoneNumber">Phone Number</label>
          <input
            className="border border-gray-200 px-3 py-2 rounded-lg"
            type="number"
            name="phoneNumber"
            id="phoneNumber"
            value={phoneNumber}
            onChange={(e) => setPhoneNumber(e.target.value)}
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