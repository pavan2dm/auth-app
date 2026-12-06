import {Link} from "react-router";

const Missing = () => {
    return <article>
        <h1>Oops!</h1>
        <p>Page Not Found</p>
        <div className="flexGlow">
            <Link to="/">Home</Link>
        </div>
    </article>
}

export default Missing;
