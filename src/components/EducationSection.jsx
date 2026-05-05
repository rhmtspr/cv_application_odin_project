export default function EducationSection() {
  return (
    <div className="">
      <div>
        <label htmlFor="fullname">Full Name</label>
        <input type="text" name="fullname" id="fullname" />
      </div>
      <div>
        <label htmlFor="email">Email</label>
        <input type="email" name="email" id="email" />
      </div>
      <div>
        <label htmlFor="phoneNumber">Phone Number</label>
        <input type="number" name="phoneNumber" id="phoneNumber" />
      </div>
    </div>
  );
}