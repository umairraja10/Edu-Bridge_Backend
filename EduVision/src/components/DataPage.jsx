import { useEffect, useState } from "react";
import { db } from "../firebase";
import { collection, getDocs, deleteDoc, doc, updateDoc } from "firebase/firestore";
import "./DataPage.css";

function DataPage() {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editingId, setEditingId] = useState(null);
  const [editForm, setEditForm] = useState({
    name: "",
    email: "",
    category: "",
    subject: "",
    message: ""
  });

  // Fetch Data
  const fetchData = async () => {
    try {
      const querySnapshot = await getDocs(collection(db, "contacts"));
      const items = querySnapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data(),
      }));
      setData(items);
      setLoading(false);
    } catch (error) {
      console.error("Error fetching data:", error);
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  // Handle Delete
  const handleDelete = async (id) => {
    const confirmDelete = window.confirm("Are you sure you want to delete this entry?");
    if (!confirmDelete) return;

    try {
      await deleteDoc(doc(db, "contacts", id));
      setData(data.filter(item => item.id !== id));
      alert("Deleted successfully!");
    } catch (error) {
      console.error("Error deleting document: ", error);
    }
  };

  // Handle Edit Start
  const handleEdit = (item) => {
    setEditingId(item.id);
    setEditForm({
      name: item.name,
      email: item.email,
      category: item.category,
      subject: item.subject,
      message: item.message
    });
  };

  // Handle Edit Form Change
  const handleChange = (e) => {
    setEditForm({
      ...editForm,
      [e.target.name]: e.target.value
    });
  };

  // Handle Update Submit
  const handleUpdate = async (e) => {
    e.preventDefault();
    try {
      await updateDoc(doc(db, "contacts", editingId), {
        ...editForm
      });
      alert("Updated successfully!");
      setEditingId(null);
      fetchData(); // refresh data
    } catch (error) {
      console.error("Error updating document: ", error);
    }
  };

  if (loading) {
    return <p className="loading">Loading data...</p>;
  }

  return (
    <div className="data-page">
      <h2>Submitted Contact Messages</h2>

      {data.length === 0 ? (
        <p>No data available.</p>
      ) : (
        <div className="table-container">
          <table>
            <thead>
              <tr>
                <th>Name</th>
                <th>Email</th>
                <th>Category</th>
                <th>Subject</th>
                <th>Message</th>
                <th>Date</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {data.map((item) => (
                <tr key={item.id}>
                  <td>
                    {editingId === item.id ? (
                      <input name="name" value={editForm.name} onChange={handleChange} />
                    ) : item.name}
                  </td>
                  <td>
                    {editingId === item.id ? (
                      <input name="email" value={editForm.email} onChange={handleChange} />
                    ) : item.email}
                  </td>
                  <td>
                    {editingId === item.id ? (
                      <input name="category" value={editForm.category} onChange={handleChange} />
                    ) : item.category}
                  </td>
                  <td>
                    {editingId === item.id ? (
                      <input name="subject" value={editForm.subject} onChange={handleChange} />
                    ) : item.subject}
                  </td>
                  <td>
                    {editingId === item.id ? (
                      <input name="message" value={editForm.message} onChange={handleChange} />
                    ) : item.message}
                  </td>
                  <td>{new Date(item.createdAt.seconds * 1000).toLocaleString()}</td>
                  <td>
                    {editingId === item.id ? (
                      <>
                        <button className="update-btn" onClick={handleUpdate}>Save</button>
                        <button className="cancel-btn" onClick={() => setEditingId(null)}>Cancel</button>
                      </>
                    ) : (
                      <>
                        <button className="edit-btn" onClick={() => handleEdit(item)}>Edit</button>
                        <button className="delete-btn" onClick={() => handleDelete(item.id)}>Delete</button>
                      </>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

export default DataPage;