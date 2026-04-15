import React from "react";

function StdInfoDisplay({ data }) {
  return (
    <div style={{ border: "2px solid green", padding: "10px", width: "45%" }}>
      <h3>DISPLAY INFORMATION</h3>

      <p><strong>ID:</strong> {data.id}</p>

      <p>
        <strong>NAME:</strong>{" "}
        {data.lastName}, {data.firstName} {data.middleName}
      </p>

      <p>
        <strong>COURSE AND SECTION:</strong>{" "}
        {data.course} - {data.section}
      </p>
    </div>
  );
}

export default StdInfoDisplay;