function About() {
  return (
    <div className="about">

      <div className="about-card">

        <h1>About Project</h1>

        <p>
          The <strong>Responsive Cards Gallery Application</strong> is a web
          application developed using React and React Router. It allows users
          to browse a collection of travel destinations through attractive
          cards, view detailed information about each destination, and navigate
          between different pages using client-side routing.
        </p>

        <h2>Project Information</h2>

        <ul>
          <li>Project Name: Responsive Cards Gallery Application</li>
          <li>Framework: React JS</li>
          <li>Routing: React Router DOM</li>
          <li>Type: Single Page Application (SPA)</li>
          <li>Responsive Design for Mobile, Tablet & Desktop</li>
        </ul>

        <h2>Student Details</h2>

        <table className="student-table">
          <tbody>
            <tr>
              <td><strong>Name</strong></td>
              <td>Your Name</td>
            </tr>

            <tr>
              <td><strong>Roll Number</strong></td>
              <td>Your Roll Number</td>
            </tr>

            <tr>
              <td><strong>College</strong></td>
              <td>Your College Name</td>
            </tr>

            <tr>
              <td><strong>Course</strong></td>
              <td>B.Tech / BCA / MCA</td>
            </tr>
          </tbody>
        </table>

        <h2>Technologies Used</h2>

        <div className="tech-grid">

          <div className="tech-card">HTML5</div>

          <div className="tech-card">CSS3</div>

          <div className="tech-card">JavaScript (ES6)</div>

          <div className="tech-card">React JS</div>

          <div className="tech-card">React Router DOM</div>

          <div className="tech-card">Responsive Design</div>

        </div>

      </div>

    </div>
  );
}

export default About;