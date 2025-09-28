
import globalPng from "../images/globe.png"

export default function Header() {
    return (<>
        <header>
            <img src={globalPng} alt="global png"/>
            <h1>my travel journal.</h1>
        </header>
    </>)
}