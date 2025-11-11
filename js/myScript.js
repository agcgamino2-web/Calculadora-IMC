class IMC {
    constructor(p, a) {
        this.peso = p;
        this.altura = a;
    }

    calcularIMC() {
        if (this.altura === 0) return 0;
        return (this.peso / (this.altura * this.altura));
    }

    obtenerCategoria() {
        const imc = this.calcularIMC();
        
        if (imc < 18.5) {
            return {
                categoria: "Bajo Peso",
                mensaje: "Necesitas aumentar tu peso, estas muy flaco.",
                imagen: "img/peso_bajo.jpg"
            };
        } else if (imc < 25) {
            return {
                categoria: "Normal",
                mensaje: "Tu peso está en un rango saludable, muy bien.",
                imagen: "img/normal.jpg"
            };
        } else if (imc < 30) {
            return {
                categoria: "Sobrepeso",
                mensaje: "Podrías beneficiarte con una dieta y ejercicio.",
                imagen: "img/sobrepeso.jpg"
            };
        } else {
            return {
                categoria: "Obesidad",
                mensaje: "Consulta a un profesional de la salud.",
                imagen: "img/obesidad.jpg"
            };
        }
    }

    generarResumen() {
        const imc = this.calcularIMC().toFixed(2);
        const categoriaData = this.obtenerCategoria();

        const html = `Tu IMC es: <strong>${imc}</strong> <br>
            Categoría: <strong>${categoriaData.categoria}</strong> <br>
            <br>
            Mensaje: ${categoriaData.mensaje}`;
            
        return {html: html, imagen: categoriaData.imagen};
    }
}

document.getElementById('forma').addEventListener("submit", function (e) {
    e.preventDefault();

    const peso = parseFloat(document.getElementById("peso").value);
    const altura = parseFloat(document.getElementById("altura").value);

    const objIMC = new IMC(peso, altura);
    const resultado = objIMC.generarResumen();

    document.getElementById("resumen").innerHTML = resultado.html;
    
    const imgElement = document.getElementById("imagenIMC");
    imgElement.src = resultado.imagen;
    imgElement.style.display = "block";
});