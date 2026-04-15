import { useState } from "react";
import StdInfo from "./std_info";
import StdInfoDisplay from "./stdinfo_display";

function Container() {
  const [formData, setFormData] = useState({
    id: "",
    lastName: "",
    firstName: "",
    middleName: "",
    course: "",
    section: "",
  });

  const [submittedData, setSubmittedData] = useState({});

  const handleSubmit = () => {
    setSubmittedData(formData);
  };

  const handleClear = () => {
    setFormData({
      id: "",
      lastName: "",
      firstName: "",
      middleName: "",
      course: "",
      section: "",
    });
    setSubmittedData({});
  };

  return (
    <div className="container">
      <StdInfo
        formData={formData}
        setFormData={setFormData}
        handleSubmit={handleSubmit}
        handleClear={handleClear}
      />

      <StdInfoDisplay data={submittedData} />
    </div>
  );
}

export default Container;