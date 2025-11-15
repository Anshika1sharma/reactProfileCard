import React, { StrictMode, useLayoutEffect } from "react";
import ReactDOM, { createRoot } from "react-dom/client";
import "./style.css";

function App(){
    return <Card avatarImage="image/me.avif" name="Anshika Sharma" description="Full stack web developer when not coding .I like to read books or watch comedy shows like GoodLuck Charlie."/>
}

function Card(props){
    return <div className="card">
        <Avatar avatarImage={props.avatarImage} name={props.name} />
        <Description name={props.name} description={props.description} />
        <Skillset />
        
    </div>
}

function Avatar(props){
    return <img className="avatar" src={props.avatarImage} alt={props.name}/>
}

function Description(props){
    return <div className="data">
            <h1>{props.name}</h1>
            <p>{props.description}</p>
        </div>
}

function Skillset(){
    return <div className="skill-list">
        <Skills skill="HTML+CSS" emoji="💪" color={"#E83C91"}/>
        <Skills skill="React" emoji="👨🏽‍💻" color={"#8CA9FF"}/>
        <Skills skill="NodeJS" emoji="👑" color={"#BADFDB"}/>
        <Skills skill="ExpressJS" emoji="🎉" color={"#E2A16F"}/>
        <Skills skill="MongoDb" emoji="✍️" color={"#B0DB9C"}/>
        <Skills skill="PostgreSQL" emoji="✍️" color={"#9B7EBD"}/>
        <Skills skill="Javascript" emoji="✍️" color={"#C599B6"}/>
        <Skills skill="Github" emoji="✍️" color={"#CDC1FF"}/>
        <Skills skill="NextJs" emoji="✍️" color={"#F19ED2"}/>
    </div>
}

function Skills(props){
    return  <div className="skill" style={{backgroundColor:props.color}}>
        <p>{props.skill}  {props.emoji}</p>
    </div>
 
    
}



const rootElement = document.getElementById("root");
const root = createRoot(rootElement);
root.render(<StrictMode><App /></StrictMode>);