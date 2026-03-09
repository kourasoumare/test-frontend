console.log("Hello")
const newboutton = document.getElementById("button")
const message = document.getElementById("message")
const countmessage = document.getElementById("counter")

const profilebutton = document.getElementById("buttonprofil")
const profilediv = document.getElementById("profile")



//
let count = 0
function addone(nbr) {
    count = count + nbr
    countmessage.textContent ="you did " + count + " Clicks"
}



//bouton pour afficher le message et compter le nombre de clicks
newboutton.addEventListener("click",function () {
console.log("You did it!!")
message.textContent = "hello my fans how are u doing today ?"

console.log(count) /*console permet d'affficher que dans la console du navigateur et pas dans la page web cest comme un test*/

addone(1)

})
// bouton pour afficher le profil en bas de la page
profilebutton.addEventListener("click", function () {
    profilediv.innerHTML = ` <img src="imagecv/moi.jpeg" alt="Profile Image"  class="profile-image"> >
    <p>I'm Koura - the web developper you need </p>
    
    `
   
     
})
//bouton pour changer le profil
/*changeprofilebutton.addEventListener("click", function () { 
    newname.textContent = "Djeneba Diallo"
    photo.src = "imagecv/moi.jpeg"
}) */       

const skillbadge = document.querySelectorAll(".span")
const selectskilltext = document.getElementById("selectskill")
//pour chaque badge de compétence on ajoute un evenement de click qui va selectionner le badge et afficher son nom dans le texte selectskilltext
skillbadge.forEach(function (badgeblabla) {
badgeblabla.addEventListener("click", function () {
    const isSelected= badgeblabla.classList.contains("selected")
    skillbadge.forEach(function(kouraBadge){
        kouraBadge.classList.remove("selected")
    })
    //si le badge est deja selectionné on le deselectionne et on affiche none sinon on le selectionne et on affiche son nom
    if(isSelected){
        selectskilltext.textContent = "Selected skill: none"
 }  else{
    badgeblabla.classList.add("selected")
    selectskilltext.textContent = "Selected skill: "+ badgeblabla.textContent

 }



    badgeblabla.classList.add("selected")
   selectskilltext.textContent = "Selected skill: "+ badgeblabla.textContent
}); 
})


const changeprofilebutton = document.getElementById("button-change")
const newname = document.getElementById("nom")
const image = document.getElementById("imagehero")
const description = document.getElementById("description")

 const profile = [
    {
        name: "Koura Soumare",
        description: "Web developpeur passionnée par les sites web modernes et des nouvelles technologies a l'affut sur l'evolution technologique et toujours prete a apprendre pour rester a la page sur le marché du travaille monde informatique evolue vite",
        image: "imagecv/koura.jpeg"
    },
    {
        name: "Djeneba Diallo",
        description: "A talented web developer",
        image: "imagecv/profile2.jpeg"
    },
    {
        name: "Makan Soumare",
        description: "A skilled web developer",
        image: "imagecv/makan.jpeg"
    }
    
]

let indiceactuel = 0;
changeprofilebutton.addEventListener("click", function () {
    indiceactuel = indiceactuel + 1

 if (indiceactuel>= profile.length ){
        indiceactuel = 0
    }

    newname.textContent = profile[indiceactuel].name
    description.textContent = profile[indiceactuel].description
    image.src = profile[indiceactuel].image
   
})

const sendemailbutton = document.getElementById("sendemail")
const subjectinput = document.getElementById("subject")
const messageinput = document.getElementById("message")

sendemailbutton.addEventListener("click", function () {
    const subject = subjectinput.value;
    const message = messageinput.value;

    const myEmail = "kourasoumare113@gmail.com";
    const mailtolink = "mailto:" +myEmail + "?subject=" + subject + "&body=" + message;

    window.location.href = mailtolink;
    })
