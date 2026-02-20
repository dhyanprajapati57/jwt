import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Suspense, lazy } from "react";
import ProtectedRoute from "./componenst/ProtectedRoute";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import "./assest/css/app.css";
//apply lazy loading
const Home = lazy(() => import("./pages/Homepage"));
const Login = lazy(() => import("./pages/Loginpage"));
const Dashboard = lazy(() => import("./pages/Dashboardpage"));

function App() {
  return (
    <>
      <BrowserRouter>
        <Suspense
          fallback={
            <div
              style={{
                textAlign: "center",
                marginTop: "120px",
                fontSize: "20px",
                fontWeight: "bold",
              }}
            >
              Loading Page...
            </div>
          }
        >
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/login" element={<Login />} />

            <Route
              path="/dashboard"
              element={
                <ProtectedRoute>
                  <Dashboard />
                </ProtectedRoute>
              }
            />
          </Routes>
        </Suspense>
      </BrowserRouter>

      <ToastContainer
        position="top-right"
        autoClose={5000}
        theme="light"
      />
    </>
  );
}

export default App;