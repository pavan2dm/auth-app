import Register from "./components/Register.jsx";
import Login from "./components/Login.jsx";
import {Routes, Route} from "react-router";
import Layout from "./components/Layout.jsx";
import Unauthorized from "./components/Unauthorized.jsx";
import Editor from "./components/Editor.jsx";
import Admin from "./components/Admin.jsx";
import Lounge from "./components/Lounge.jsx";
import Home from "./components/Home.jsx";
import Missing from "./components/Missing.jsx";
import RequireAuth from "./components/RequireAuth.jsx";
import LinkPage from "./components/LinkPage.jsx";

export default function App() {
  return (
      <Routes>
          <Route path="/" element={<Layout />}>
              {/*public routes*/}
              <Route path="login" element={<Login />} />
              <Route path="register" element={<Register />} />
              <Route path="linkpage" element={<LinkPage />} />
              <Route path="unauthorized" element={<Unauthorized />} />

              {/*protected routes*/}
              <Route element={<RequireAuth allowedRoles={["read", "edit", "admin"]} />}>
                  <Route path="/" element={<Home />} />
              </Route>
              <Route element={<RequireAuth allowedRoles={["edit"]} />}>
                  <Route path="editor" element={<Editor />} />
              </Route>
              <Route element={<RequireAuth allowedRoles={["admin"]} />}>
                  <Route path="admin" element={<Admin />} />
              </Route>
              <Route element={<RequireAuth allowedRoles={["edit", "admin"]} />}>
                  <Route path="lounge" element={<Lounge />} />
              </Route>

              {/*catch all*/}
              <Route path="*" element={<Missing />} />
          </Route>
      </Routes>
  );
}
