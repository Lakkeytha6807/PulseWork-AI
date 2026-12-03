import Card from "./card";

function Watches(){
    return(
        <>
        <h1>Watches</h1>
        <div className="Container">
        <Card name="Casio" image="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTmZ8wlZXFrtl0K50Gi8n5vSsNulgGMwvJe1u__oN7VyA&s" price="1000"/>
        <Card name="timex" image="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRlTkz3tiSLYCRKz2GeOYtLyROlWEdgRXOQgXbT5qrcaw&s=10" price="1200"/>
        <Card name="Carlington" image="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSImqaVUvVhf9DOSw7wT_oQVkcG2Wb0rkqhSOtFYjGzvQ&s=10" price="1500"/>
        </div>
        </>
    )
}
 export default Watches;