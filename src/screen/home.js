import React from "react";
import Nav from "../components/nav";
import Foot from "../components/foot";
import Card  from "../components/card";
import Slides from "../components/slides";


function Home(){
    return(<nav>
        <Nav/>
        <Slides/>
        <Card/>
        <Foot/>
    </nav>)
}

export default Home;