import { useState } from "react";
import { db } from "../firebase";
import { collection, addDoc } from "firebase/firestore";
import "./ContactForm.css";

function ContactForm() {

const [form, setForm] = useState({
name:"",
email:"",
category:"",
subject:"",
message:""
});

const handleChange = (e) => {
setForm({
...form,
[e.target.name]: e.target.value
});
};

const handleSubmit = async (e) => {
e.preventDefault();

try{

await addDoc(collection(db,"contacts"),{
...form,
createdAt: new Date()
});

alert("Message Sent Successfully!");

setForm({
name:"",
email:"",
category:"",
subject:"",
message:""
});

}catch(error){
console.error("Error adding document: ", error);
}

};

return (

<div className="contact-container">

<div className="contact-card">

<h2>Contact Us</h2>
<p className="contact-subtitle">
We would love to hear from you
</p>

<form onSubmit={handleSubmit} className="contact-form">

<div className="form-group">
<label>Name</label>
<input
name="name"
value={form.name}
onChange={handleChange}
placeholder="Enter your name"
/>
</div>

<div className="form-group">
<label>Email</label>
<input
name="email"
value={form.email}
onChange={handleChange}
placeholder="Enter your email"
/>
</div>

<div className="form-group">
<label>Category</label>
<select
name="category"
value={form.category}
onChange={handleChange}
>
<option value="">Select Category</option>
<option value="teachers">Teachers</option>
<option value="parents">Parents</option>
<option value="ngos">NGOs</option>
<option value="volunteers">Volunteers</option>
</select>
</div>

<div className="form-group">
<label>Subject</label>
<input
name="subject"
value={form.subject}
onChange={handleChange}
placeholder="Enter subject"
/>
</div>

<div className="form-group">
<label>Message</label>
<textarea
name="message"
value={form.message}
onChange={handleChange}
placeholder="Write your message"
/>
</div>

<button type="submit" className="submit-btn">
Send Message
</button>

</form>

</div>

</div>

);
}

export default ContactForm;