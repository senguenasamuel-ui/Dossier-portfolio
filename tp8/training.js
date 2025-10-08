function somme(){

    var a = document.getElementById("t1").value;
    var b = document.getElementById("t2").value;
    var c = Number(a) + Number(b);
    document.getElementById("resultat").value = c;



}
function soustraction(){

    var a = document.getElementById("t1").value;
    var b = document.getElementById("t2").value;
    var c = Number(a) - Number(b);
    document.getElementById("resultat").value = c;


}
function multiplication(){

    var a = document.getElementById("t1").value;
    var b = document.getElementById("t2").value;
    var c = Number(a) * Number(b);
    document.getElementById("resultat").value = c;


}
function division(){
    var a = document.getElementById("t1").value;
    var b = document.getElementById("t2").value;
    var c = Number(a) / Number(b);
    document.getElementById("resultat").value = c;
    if (a == 0){
        document.getElementById("resultat").value = 0;
    }   
    else if (b == 0){
        document.getElementById("resultat").value = "Erreur: Division par zéro";
    }


}
function permuter(){
    var a = document.getElementById("t1").value;
    var b = document.getElementById("t2").value;
    document.getElementById("t1").value = b;
    document.getElementById("t2").value = a;
    document.getElementById("resultat").value = "Les valeurs ont été permutées";

}
function pair(){
    var a = document.getElementById("t1").value;
    if (a % 2 == 0){
        document.getElementById("parite").value = "Le nombre est pair";
    } 
    else {
        document.getElementById("parite").value = "Le nombre est impair";
    }

}   
