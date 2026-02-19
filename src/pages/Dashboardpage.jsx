import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useForm } from "react-hook-form";
import Navbar from "../componenst/Navbar";
import {
  fetchCountries,
  addCountry,
  deleteCountry,
  updateCountry,
} from "../redux/reducer/countrySlice";
import "../assest/css/app.css";
import { toast } from "react-toastify";

const Dashboard = () => {
  const dispatch = useDispatch();
  const { countries, loading } = useSelector((state) => state.country);

  const { register, handleSubmit, reset, setValue } = useForm();

  const [editId, setEditId] = useState(null); //  track editing country

  // Fetch countries
  useEffect(() => {
    dispatch(fetchCountries());
  }, [dispatch]);

  // ADD or UPDATE
  const onSubmit = async (data) => {
    try {
      if (editId) {
        // UPDATE
        await dispatch(
          updateCountry({
            id: editId,
            data,
          }),
        ).unwrap();

        toast.success("Country Updated Successfully");
        setEditId(null);
      } else {
        // ADD
        await dispatch(addCountry(data)).unwrap();
        toast.success("Country Added Successfully");
      }
      reset();
    } catch {
      toast.error("Operation Failed");
    }
  };

  // DELETE
  const handleDelete = async (id) => {
    try {
      await dispatch(deleteCountry(id)).unwrap();
      toast.success("Country Deleted");
    } catch {
      toast.error("Delete Failed");
    }
  };

  const handleEdit = (country) => {
    setEditId(country._id);
    setValue("name", country.name);
    setValue("code", country.code);
    setValue("mobileCode", country.mobileCode);
  };

  return (
    <>
      <Navbar />
      <div className="dashboard">
        <h2 className="title">Dashboard (Protected)</h2>

        {/* FORM */}
        <div className="form-card">
          <h3>{editId ? "Update Country" : "Add Country"}</h3>

          <form onSubmit={handleSubmit(onSubmit)}>
            <input
              type="text"
              placeholder="Name"
              {...register("name", { required: true })}
            />

            <input
              type="text"
              placeholder="Code"
              {...register("code", { required: true })}
            />

            <input
              type="text"
              placeholder="Mobile Code"
              {...register("mobileCode", { required: true })}
            />

            <button type="submit" className="add-btn" disabled={loading}>
              {loading
                ? editId
                  ? "Updating..."
                  : "Adding..."
                : editId
                  ? "Update Country"
                  : "Add Country"}
            </button>
          </form>
        </div>

        {/* LIST */}
        <h3 className="list-title">Country List</h3>

        <div className="country-grid">
          {countries.length === 0 ? (
            <p>No countries found</p>
          ) : (
            countries.map((country) => (
              <div key={country._id} className="country-card">
                <p>
                  <strong>Name:</strong> {country.name}
                </p>
                <p>
                  <strong>Code:</strong> {country.code}
                </p>
                <p>
                  <strong>Mobile:</strong> {country.mobileCode}
                </p>

                <div className="button-group">
                  <button
                    onClick={() => handleEdit(country)}
                    className="update-btn"
                  >
                    update
                  </button>

                  <button
                    onClick={() => handleDelete(country._id)}
                    className="delete-btn"
                  >
                    Delete
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </>
  );
};
export default Dashboard;
