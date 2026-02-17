import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import Navbar from "../componenst/Navbar";
import {
  fetchCountries,
  addCountry,
  deleteCountry,
  updateCountry,
} from "../reducer/countrySlice";
import "../css/deshboard.css";

const Dashboard = () => {
  const dispatch = useDispatch();
  const { countries, loading } = useSelector((state) => state.country);

  const [name, setName] = useState("");
  const [code, setCode] = useState("");
  const [mobileCode, setMobileCode] = useState("");

  // Fetch on load
  useEffect(() => {
    dispatch(fetchCountries());
  }, [dispatch]);

  // Add
  const handleAdd = async (e) => {
    e.preventDefault();

    const result = await dispatch(
      addCountry({ name, code, mobileCode })
    );

    if (addCountry.fulfilled.match(result)) {
      setName("");
      setCode("");
      setMobileCode("");
      dispatch(fetchCountries());
    }
  };

  // Delete
  const handleDelete = async (id) => {
    await dispatch(deleteCountry(id));
  };

  // Update
  const handleUpdate = async (id) => {
    const newName = prompt("Enter new name:");
    const newCode = prompt("Enter new code:");
    const newMobileCode = prompt("Enter new mobile code:");

    if (!newName || !newCode || !newMobileCode) return;

    await dispatch(
      updateCountry({
        id,
        data: {
          name: newName,
          code: newCode,
          mobileCode: newMobileCode,
        },
      })
    );

    dispatch(fetchCountries());
  };

  return (
    <>
      <Navbar />

      <div className="dashboard">
        <h2 className="title">Dashboard (Protected)</h2>
        <p className="subtitle">
          Manage country codes with add, update and delete
        </p>

        {/* ADD FORM */}
        <div className="form-card">
          <h3>Add Country</h3>
          <form onSubmit={handleAdd}>
            <input
              type="text"
              placeholder="Name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />

            <input
              type="text"
              placeholder="Code"
              value={code}
              onChange={(e) => setCode(e.target.value)}
              required
            />

            <input
              type="text"
              placeholder="Mobile Code"
              value={mobileCode}
              onChange={(e) => setMobileCode(e.target.value)}
              required
            />

            <button type="submit" className="add-btn" disabled={loading}>
              {loading ? "Adding..." : "Add Country"}
            </button>
          </form>
        </div>

        {/* LIST */}
        <h3 className="list-title">Country List</h3>

        <div className="country-grid">
          {countries.map((country) => (
            <div key={country._id} className="country-card">
              <p><strong>Name:</strong> {country.name}</p>
              <p><strong>Code:</strong> {country.code}</p>
              <p><strong>Mobile:</strong> {country.mobileCode}</p>

              <div className="button-group">
                <button
                  onClick={() => handleUpdate(country._id)}
                  className="update-btn"
                >
                  Update
                </button>

                <button
                  onClick={() => handleDelete(country._id)}
                  className="delete-btn"
                >
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
};

export default Dashboard;
