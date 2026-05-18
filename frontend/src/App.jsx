import {
    BrowserRouter,
    Routes,
    Route,
} from "react-router-dom";

import Navbar from "./components/Navbar";

import ProtectedRoute from "./components/ProtectedRoute";

import Login from "./pages/Login";

import Dashboard from "./pages/Dashboard";

import StudentList from "./pages/StudentList";

import StudentDetail from "./pages/StudentDetail";

import Upload from "./pages/Upload";


function App() {

    return (

        <BrowserRouter>

             {
                localStorage.getItem(
                    "access_token"
                ) && <Navbar />
            }

            <Routes>

                {/* ================================= */}
                {/* PUBLIC ROUTE */}
                {/* ================================= */}

                <Route
                    path="/"
                    element={<Login />}
                />


                {/* ================================= */}
                {/* PROTECTED ROUTES */}
                {/* ================================= */}

                <Route
                    path="/dashboard"
                    element={
                        <ProtectedRoute>

                            <Dashboard />

                        </ProtectedRoute>
                    }
                />


                <Route
                    path="/students"
                    element={
                        <ProtectedRoute>

                            <StudentList />

                        </ProtectedRoute>
                    }
                />


                <Route
                    path="/students/:id"
                    element={
                        <ProtectedRoute>

                            <StudentDetail />

                        </ProtectedRoute>
                    }
                />


                <Route
                    path="/upload"
                    element={
                        <ProtectedRoute>

                            <Upload />

                        </ProtectedRoute>
                    }
                />

            </Routes>

        </BrowserRouter>
    );
}

export default App;