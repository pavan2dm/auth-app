import {Link} from "react-router";

const Lounge = () => {
    return <section>
        <h1>The Lounge</h1>
        <br/>
        <p>You have LOUNGE access!</p>
        <div className="flexGlow">
            <Link to="/">Home</Link>
        </div>
    </section>
}

export default Lounge;
