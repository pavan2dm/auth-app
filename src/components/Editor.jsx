import {Link} from "react-router";

const Editor = () => {
    return <section>
        <h1>Editor Page</h1>
        <br/>
        <p>You have EDITOR role!</p>
        <div className="flexGlow">
            <Link to="/">Home</Link>
        </div>
    </section>
}

export default Editor;
