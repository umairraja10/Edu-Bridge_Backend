import { useState } from "react";

function ContactForm() {

  const [form, setForm] = useState({
    name: "",
    email: "",
    category: "",
    subject: "",
    message: ""
  });

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log(form);
  };

  return (
    <div className="contact-box">

      <h1>Get in Touch</h1>

      <form onSubmit={handleSubmit}>

        <div className="row">
          <input
            name="name"
            placeholder="Name"
            onChange={handleChange}
          />

          <input
            name="email"
            placeholder="Email"
            onChange={handleChange}
          />
        </div>

        <select
          name="category"
          onChange={handleChange}
        >
          <option value="">Select Category</option>
          <option value="teachers">Teachers</option>
          <option value="parents">Parents</option>
          <option value="ngos">NGOs</option>
          <option value="volunteers">Volunteers</option>
        </select>

        <input
          name="subject"
          placeholder="Subject"
          onChange={handleChange}
        />

        <textarea
          name="message"
          placeholder="Message"
          onChange={handleChange}
        />

        <button type="submit" className="btn-primary">
          Send Message
        </button>

      </form>
    </div>
  );
}

export default ContactForm;