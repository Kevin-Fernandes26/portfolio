import React from "react";

// Sample Data
const personsData = [
  { name: "John Doe", dateOfBirth: "1990-01-15" },
  { name: "Jane Smith", dateOfBirth: "1985-05-20" },
  { name: "Alice Johnson", dateOfBirth: "1995-09-10" }
];

// Age Calculation Function
const calculateAge = (dob) => {
  const birthDate = new Date(dob);
  const today = new Date();

  let age = today.getFullYear() - birthDate.getFullYear();

  const monthDiff = today.getMonth() - birthDate.getMonth();

  if (
    monthDiff < 0 ||
    (monthDiff === 0 && today.getDate() < birthDate.getDate())
  ) {
    age--;
  }

  return age;
};

// Component
function PersonDetails() {
  return (
    <div>
      <h1>Person Details</h1>

      {personsData.map((person, index) => (
        <div key={index}>
          <h3>{person.name}</h3>
          <p>Date of Birth: {person.dateOfBirth}</p>
          <p>Age: {calculateAge(person.dateOfBirth)}</p>
          <hr />
        </div>
      ))}
    </div>
  );
}

export default PersonDetails;