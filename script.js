function oblicz(){
let wartosc = document.getElementById('liczba').value;
let liczbaCalkowita = parseInt(wartosc);
let wynik=document.getElementById("wynik");

if(liczbaCalkowita > 10 ){
     wynik.innerHTML ="Wpisana liczba jest wieksza od 10";
}else if(liczbaCalkowita < 10){
     wynik.innerHTML ="Wpisana liczba jest mniejsza od 10";
}else{
    wynik.innerHTML ="Wpisana liczba jest rowna od 10";
}
}