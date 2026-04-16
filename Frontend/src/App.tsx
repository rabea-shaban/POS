import { BrowserRouter, Route, Routes } from "react-router-dom";
import "./App.css";
import Header from "./components/Header";
import { AuthProvider } from "./context/authContext";
import Login from "./pages/Login";

const Placeholder = ({ name }: { name: string }) => (
  <div className="pt-20 p-6 text-xl">{name}</div>
);

function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Header />
        <Routes>
          <Route path="/" element={<Placeholder name="Home" />} />
          <Route path="/products" element={<Placeholder name="Products" />} />
          <Route path="/invoice" element={<Placeholder name="Invoice" />} />
          <Route path="/coustmer" element={<Placeholder name="Customer" />} />
          <Route path="/reports" element={<Placeholder name="Reports" />} />
          <Route
            path="/notificstions"
            element={<Placeholder name="Notifications" />}
          />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Placeholder name="Register" />} />
          <Route path="/profile" element={<Placeholder name="Profile" />} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}

export default App;
