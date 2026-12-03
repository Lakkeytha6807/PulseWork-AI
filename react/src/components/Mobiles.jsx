import Card from "./card";

function Mobiles(){
    return(
        <>
        <h1>Mobiles</h1>
        <div className="Container">
        <Card name="Vivo" image="https://exstatic-in.vivo.com/Oz84QB3Wo0uns8j1/in/1786600831082/cee2e4f00c094a18d0cc4ea780b6d87c.png_w860-h860.webp" price="20000"/>
        <Card name="Redmi" image="https://i02.appmifile.com/mi-com-product/fly-birds/redmi-note-14/PC/redmi-note-14-pc1.webp" price="25000"/>
        <Card name="Motorola" image="https://motorolain.vtexassets.com/arquivos/ids/162469-800-auto?width=800&height=auto&aspect=true" price="35000"/>
        </div>
        </>
    )
}
export default Mobiles;