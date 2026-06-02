
var imagenes=[
    "imaganes/img.jpg",
    "imagenes/per.jpg",
    "imagenes/perr.jpg",
    "imagenes/perro.jpg",
    "imagenes/images.jpg",
]
var i= 0;


document.getElementById("siguiente").addEventListener("click",() => {
    if(i < 4){
        i++;
    }
    document.getElementById("imagenes").setAttribute("src",imagenes[i]);

});

document.getElementById("anterior").addEventListener("click",() => {
    if(i > 0){
        i--;
    }
    document.getElementById("imagenes").setAttribute("src",imagenes[i]);

});