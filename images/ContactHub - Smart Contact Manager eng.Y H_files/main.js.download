var colors = ["bgred", "bggreen"];

var contactNameInput = document.getElementById("fullName");
var contactNumberInput = document.getElementById("phoneNumber");
var contactEmailInput = document.getElementById("emailAddress");
var contactAddressInput = document.getElementById("Address");
var contactGroupInput = document.getElementById("Group");
var contactNotesInput = document.getElementById("Notes");
var contactImageInput = document.getElementById("change-photo");
var contactFavInput = document.getElementById("fav");
var contactEmargInput = document.getElementById("emarg");
var ContacList = [];
var contactFavList = [];
var contactEmarngList = [];

if (localStorage.getItem("contactList")) {
  ContacList = JSON.parse(localStorage.getItem("contactList"));
  getFavItems();
  getEmarngitem();
  displayContactList();
  dispalyFavor();
  dispalayEmarg();
  console.log(ContacList);
  console.log(contactFavList);
  console.log(contactEmarngList);
}
checkItemes()

function checkItemes(){
  if (ContacList.length == 0) {
  document.getElementById("contacts").innerHTML = `nooooooooooooooooooooooo`;
}
}

function AddContact() {
  var UserContact = {
    
    userName: contactNameInput.value,
    userNumber: contactNumberInput.value,
    userEmail: contactEmailInput.value,
    userAddress: contactAddressInput.value,
    userGroup: contactGroupInput.value,
    userfav: contactFavInput.checked,
    useremar: contactEmargInput.checked,
  };

  if (UserContact.userfav) {
    contactFavList.push(UserContact);
  }
  if (UserContact.useremar) {
    contactEmarngList.push(UserContact);
  }

  ContacList.push(UserContact);

  localStorage.setItem("contactList", JSON.stringify(ContacList));
  displayContactList();
  dispalyFavor();
  dispalayEmarg();
}

function displayContactList() {
  var cartona = ``;
  for (let i = 0; i < ContacList.length; i++) {
    cartona += `<div class="contact-card col-12 col-sm-6 p-2">
                            <div class="inner p-3 shadow rounded-4">
                                <div>
                                    <div class="d-flex gap-3  align-items-start">
                                        <img src="images/contact-image.jpg" alt="contact image"
                                            class="rounded-4 col-12">
                                        <div>
                                            <h3 class="fs-5">${
                                              ContacList[i].userName
                                            }</h3>
                                            <div class="d-flex align-items-center gap-2">
                                                <div class="bg-primary bg-opacity-10 py-1 px-2 fit-content rounded-3">
                                                    <i class="fa-solid fa-phone text-primary small"></i>
                                                </div>
                                                <span class="text-secondary fw-medium">${
                                                  ContacList[i].userNumber
                                                }</span>
                                            </div>
                                        </div>
                                    </div>
                                    <div class="pt-2 d-flex align-items-center gap-2">
                                        <div class="bg-main p-1 px-2 rounded-2 fit-content">
                                            <i class="fa-solid fa-envelope text-purple small"></i>
                                        </div>
                                        <span class="text-secondary">${
                                          ContacList[i].userEmail
                                        }</span>
                                    </div>
                                    <div class="pt-2 d-flex align-items-center gap-2">
                                        <div class="bg-success bg-opacity-10 p-1 px-2 rounded-2 fit-content">
                                            <i class="fa-solid fa-location-dot text-success small"></i>
                                        </div>
                                        <span class="text-secondary">test</span>
                                    </div>
                                    <div class="py-3">
                                        <div class="bg-main p-1 px-2 rounded-2 fit-content">
                                            <span class="small text-purple">${
                                              ContacList[i].userGroup
                                            }</span>
                                        </div>
                                    </div>
                                </div>
                                <div class="border-top border-1 border-secondary border-opacity-10 pt-3">
                                    <div class="d-flex align-items-center justify-content-between">
                                        <div class="d-flex gap-3">
                                            <div class="bg-success bg-opacity-10 py-1 px-2 rounded-2 fit-content">
                                                <i class="fa-solid fa-phone text-success small"></i>
                                            </div>
                                            <div class="bg-main bg-opacity-10 py-1 px-2 rounded-2 fit-content">
                                                <i class="fa-solid fa-envelope text-purple small"></i>
                                            </div>
                                        </div>
                                        <div class="d-flex gap-3 align-items-center">
                                        ${
                                          ContacList[i].userfav
                                            ? `<button onclick="toggleFav(${i})" class="border-0 bg-transparent"><i
                                                  style="color:yellow"  class="fa-solid fa-star "></i></button>`
                                            : `<button onclick="toggleFav(${i})" class="border-0 bg-transparent"><i
                                                    class="fa-regular fa-star text-secondary"></i></button>`
                                        }
                                            ${
                                              ContacList[i].useremar
                                                ? `<button onclick="toggleEmarj(${i})" class="border-0 bg-transparent"><i
                                                   style="color:red" class="fa-solid fa-heart "></i></button>`
                                                : `<button onclick="toggleEmarj(${i})" class="border-0 bg-transparent"><i
                                                    class="fa-regular fa-heart text-secondary"></i></button>`
                                            }
                                            
                                            <button onclick="updateItem(${i})" data-bs-toggle="modal"
                    data-bs-target="#staticBackdrop" class="border-0 bg-transparent"><i
                                                    class="fa-solid fa-pen text-secondary"></i></button>
                                            <button onclick="deleteItem(${i})" class="border-0 bg-transparent"><i
                                                    class="fa-solid fa-trash text-secondary"></i></button>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>`;
  }

  document.getElementById("contacts").innerHTML = cartona;
  document.getElementById("total").innerHTML = ContacList.length;
}

function getFavItems() {
  contactFavList = [];
  for (let i = 0; i < ContacList.length; i++) {
    if (ContacList[i].userfav) {
      contactFavList.push(ContacList[i]);
    }
  }
}

function dispalyFavor() {
  var cartona = "";
  for (let i = 0; i < contactFavList.length; i++) {
    cartona += `<div class="contact p-2 d-flex align-items-center justify-content-between gap-2 rounded-3">
                                        <img src="images/contact-image.jpg" alt="favorite image" class="rounded-2">
                                        <div class="contact-info me-auto">
                                            <h6 class="small fw-medium m-0">${contactFavList[i].userName}</h6>
                                            <p class="text-secondary m-0">${contactFavList[i].userNumber}</p>
                                        </div>
                                        <div
                                            class="call-bg bg-success bg-opacity-25 rounded-2 d-flex align-items-center justify-content-center">
                                            <i class="fa-solid fa-phone text-success"></i>
                                        </div>
                                    </div>`;
  }
  document.getElementById("favorite-count").innerHTML=contactFavList.length
  document.getElementById("favorite").innerHTML = cartona;
}

function getEmarngitem() {
  contactEmarngList = [];
  for (let i = 0; i < ContacList.length; i++) {
    if (ContacList[i].useremar) {
      contactEmarngList.push(ContacList[i]);
    }
  }
}

function dispalayEmarg() {
  var cartona = "";
  for (let i = 0; i < contactEmarngList.length; i++) {
    cartona += `<div class="contact p-2 d-flex align-items-center justify-content-between gap-2 rounded-3">
                                        <img src="images/contact-image.jpg" alt="favorite image" class="rounded-2">
                                        <div class="contact-info me-auto">
                                            <h6 class="small fw-medium m-0">${contactEmarngList[i].userName}</h6>
                                            <p class="text-secondary m-0">${contactEmarngList[i].userNumber}</p>
                                        </div>
                                        <div
                                            class="call-bg bg-success bg-opacity-25 rounded-2 d-flex align-items-center justify-content-center">
                                            <i class="fa-solid fa-phone text-success"></i>
                                        </div>
                                    </div>`;
  }

  document.getElementById("emarj").innerHTML = cartona;
  document.getElementById("Emar-count").innerHTML=contactEmarngList.length
}

function toggleFav(index) {
  
  ContacList[index].userfav = !ContacList[index].userfav;
  localStorage.setItem("contactList", JSON.stringify(ContacList));
  displayContactList();
  getFavItems();
  dispalyFavor();
}

function toggleEmarj(index) {
  console.log(ContacList[index].useremar)
  ContacList[index].useremar = !ContacList[index].useremar;
  localStorage.setItem("contactList", JSON.stringify(ContacList));
  displayContactList();
  getEmarngitem();
  dispalayEmarg();
}

 
function deleteItem(index){
  ContacList.splice(index,1)
  localStorage.setItem("contactList", JSON.stringify(ContacList));
  displayContactList();
  getFavItems()
  getEmarngitem()
  dispalyFavor();
  dispalayEmarg();
  checkItemes()
 
}

var cureentIndex;

function updateItem(index){
  cureentIndex=index

  document.getElementById("addBtn").classList.replace("d-block","d-none")
  document.getElementById("UpdateBtn").classList.replace("d-none","d-block")

   contactNameInput.value = ContacList[index].userName
 contactNumberInput.value = ContacList[index].userNumber
 contactEmailInput.value = ContacList[index].userEmail
 contactAddressInput.value = ContacList[index].userAddress
 contactGroupInput.value = ContacList[index].userGroup
 contactFavInput.checked = ContacList[index].userfav
 contactEmargInput.checked = ContacList[index].useremar;

  
 
}
function updateContent (){
  var UserContact = {
    userName: contactNameInput.value,
    userNumber: contactNumberInput.value,
    userEmail: contactEmailInput.value,
    userAddress: contactAddressInput.value,
    userGroup: contactGroupInput.value,
    userfav: contactFavInput.checked,
    useremar: contactEmargInput.checked,
  };
  ContacList.splice(cureentIndex,1,UserContact)
  localStorage.setItem("contactList", JSON.stringify(ContacList));
  getFavItems()
  getEmarngitem()
  displayContactList();
  dispalayEmarg()
  dispalyFavor()
   document.getElementById("addBtn").classList.replace("d-none","d-block")
  document.getElementById("UpdateBtn").classList.replace("d-block","d-none")

}


document.getElementById("staticBackdrop").addEventListener("hidden.bs.modal",function(){
  document.getElementById("addBtn").classList.replace("d-none","d-block")
  document.getElementById("UpdateBtn").classList.replace("d-block","d-none")
  clear()
 

})


// var array=["jooo","amr","ahmed"]


function clear(){
    contactNameInput.value = null
 contactNumberInput.value = null
 contactEmailInput.value = null
 contactAddressInput.value =null
 contactGroupInput.value = null
 contactFavInput.checked = null
 contactEmargInput.checked = null
}


 var searchInput= document.getElementById("searcInput")
function searchItem(){
  var cartona=''
  
  for (let i = 0; i < ContacList.length; i++) {

     if  (ContacList[i].userName.toLowerCase().includes(searchInput.value.toLowerCase())||ContacList[i].userNumber.includes(searchInput.value)){

      cartona += `<div class="contact-card col-12 col-sm-6 p-2">
                            <div class="inner p-3 shadow rounded-4">
                                <div>
                                    <div class="d-flex gap-3  align-items-start">
                                        <img src="images/contact-image.jpg" alt="contact image"
                                            class="rounded-4 col-12">
                                        <div>
                                            <h3 class="fs-5">${
                                              ContacList[i].userName
                                            }</h3>
                                            <div class="d-flex align-items-center gap-2">
                                                <div class="bg-primary bg-opacity-10 py-1 px-2 fit-content rounded-3">
                                                    <i class="fa-solid fa-phone text-primary small"></i>
                                                </div>
                                                <span class="text-secondary fw-medium">${
                                                  ContacList[i].userNumber
                                                }</span>
                                            </div>
                                        </div>
                                    </div>
                                    <div class="pt-2 d-flex align-items-center gap-2">
                                        <div class="bg-main p-1 px-2 rounded-2 fit-content">
                                            <i class="fa-solid fa-envelope text-purple small"></i>
                                        </div>
                                        <span class="text-secondary">${
                                          ContacList[i].userEmail
                                        }</span>
                                    </div>
                                    <div class="pt-2 d-flex align-items-center gap-2">
                                        <div class="bg-success bg-opacity-10 p-1 px-2 rounded-2 fit-content">
                                            <i class="fa-solid fa-location-dot text-success small"></i>
                                        </div>
                                        <span class="text-secondary">test</span>
                                    </div>
                                    <div class="py-3">
                                        <div class="bg-main p-1 px-2 rounded-2 fit-content">
                                            <span class="small text-purple">${
                                              ContacList[i].userGroup
                                            }</span>
                                        </div>
                                    </div>
                                </div>
                                <div class="border-top border-1 border-secondary border-opacity-10 pt-3">
                                    <div class="d-flex align-items-center justify-content-between">
                                        <div class="d-flex gap-3">
                                            <div class="bg-success bg-opacity-10 py-1 px-2 rounded-2 fit-content">
                                                <i class="fa-solid fa-phone text-success small"></i>
                                            </div>
                                            <div class="bg-main bg-opacity-10 py-1 px-2 rounded-2 fit-content">
                                                <i class="fa-solid fa-envelope text-purple small"></i>
                                            </div>
                                        </div>
                                        <div class="d-flex gap-3 align-items-center">
                                        ${
                                          ContacList[i].userfav
                                            ? `<button onclick="toggleFav(${i})" class="border-0 bg-transparent"><i
                                                  style="color:yellow"  class="fa-solid fa-star "></i></button>`
                                            : `<button onclick="toggleFav(${i})" class="border-0 bg-transparent"><i
                                                    class="fa-regular fa-star text-secondary"></i></button>`
                                        }
                                            ${
                                              ContacList[i].useremar
                                                ? `<button onclick="toggleEmarj(${i})" class="border-0 bg-transparent"><i
                                                   style="color:red" class="fa-solid fa-heart "></i></button>`
                                                : `<button onclick="toggleEmarj(${i})" class="border-0 bg-transparent"><i
                                                    class="fa-regular fa-heart text-secondary"></i></button>`
                                            }
                                            
                                            <button onclick="updateItem(${i})" data-bs-toggle="modal"
                    data-bs-target="#staticBackdrop" class="border-0 bg-transparent"><i
                                                    class="fa-solid fa-pen text-secondary"></i></button>
                                            <button onclick="deleteItem(${i})" class="border-0 bg-transparent"><i
                                                    class="fa-solid fa-trash text-secondary"></i></button>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>`



     }
    
    
  }
  document.getElementById("contacts").innerHTML = cartona;

  

}

var Username= ["Youssef","Hesham"]

console.log(Username[0][0])
console.log(Username[1][0])

// function getFirstCharFromName(index, list) {
//   // get first character from name
//   var characterName = "";
//   var characterNameList = list[index].name.split(" ");

//   if (characterNameList.length >= 2) {
//     characterName =
//       characterNameList[0].split("")[0] + characterNameList[1].split("")[0];
//   } else {
//     characterName = characterNameList[0].split("")[0];
//   }
//   return characterName.toUpperCase();
// }