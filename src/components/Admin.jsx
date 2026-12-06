import {Link} from "react-router";

const Admin = () => {
    return <section>
        <h1>Admin Page</h1>
        <br/>
        <p>You have ADMIN role!</p>
        <div className="flexGlow">
            <Link to="/">Home</Link>
        </div>
    </section>
}

export default Admin;
