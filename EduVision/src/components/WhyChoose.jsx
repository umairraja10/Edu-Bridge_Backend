import "./WhyChoose.css";

function WhyChoose() {
  return (
    <section className="why-choose">

      <h2>Why Choose <span>Edu-Vision</span>?</h2>

      <div className="why-container">

        <div className="why-card">
          <div className="icon"><i className="fa-solid fa-user-gear"></i></div>
          <h3>Teachers & Educators</h3>
          <p>
            Join us to share your skills, inspire young learners and help build
            a future where every child has access to quality education.
          </p>
        </div>

        <div className="why-card">
          <div className="icon"><i className="fa-solid fa-chart-line"></i></div>
          <h3>Parents & Guardians</h3>
          <p>
            Be the voice of your child or community let us know how we can
            support you.
          </p>
        </div>

        <div className="why-card">
          <div className="icon"><i className="fa-solid fa-rocket"></i></div>
          <h3>NGOs & Community Groups</h3>
          <p>
            Partner with us to deliver resources and extend support in
            underserved areas.
          </p>
        </div>

        <div className="why-card">
          <div className="icon"><i className="fa-solid fa-bullseye"></i></div>
          <h3>Donors & Volunteers</h3>
          <p>
            Whether you give time, funds or expertise, your involvement opens
            doors for children.
          </p>
        </div>

      </div>
    </section>
  );
}

export default WhyChoose;