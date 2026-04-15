import React from "react";

function StdInfo({ formData, setFormData, handleSubmit, handleClear }) {

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  return (
    <div style={{ border: "2px solid green", padding: "10px", width: "45%" }}>
      <h3>STUDENT INFORMATION</h3>

      <input name="id" placeholder="Enter ID" value={formData.id} onChange={handleChange} />
      <br /><br />

      <input name="lastName" placeholder="Last Name" value={formData.lastName} onChange={handleChange} />
      <br /><br />

      <input name="firstName" placeholder="First Name" value={formData.firstName} onChange={handleChange} />
      <br /><br />

      <input name="middleName" placeholder="Middle Name" value={formData.middleName} onChange={handleChange} />
      <br /><br />

      <input name="course" placeholder="Course" value={formData.course} onChange={handleChange} />
      <br /><br />

      <input name="section" placeholder="Section" value={formData.section} onChange={handleChange} />
      <br /><br />

      <button onClick={handleSubmit}>ENTER</button>
      <button onClick={handleClear} style={{ marginLeft: "10px" }}>
        CLEAR
      </button>
    </div>
  );
}

export default StdInfo;