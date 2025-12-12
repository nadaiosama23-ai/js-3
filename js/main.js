var colors = ["bgred", "bggreen"];                                      // ??     
var contactNameInput = document.getElementById("fullName");
var contactNumberInput = document.getElementById("phoneNumber");
var contactEmailInput = document.getElementById("emailAddress");
var contactAddressInput = document.getElementById("Address");
var contactGroupInput = document.getElementById("Group");
var contactNotesInput = document.getElementById("Notes"); 
var contactFavInput = document.getElementById("fav");
var contactEmargInput = document.getElementById("emarg"); 
var ContactList = [];
var contactFavList = [];
var contactEmarngList = [];

if(localStorage.getItem('ContactList')) {
    ContactList =JSON.parse(localStorage.getItem('ContactList'))
    display()
    getFavItems()
    getEmarg()
    console.log(ContactList);
    console.log(contactFavList);
    console.log(contactEmarngList);
}

function hello() {
    console.log("hello");
    var user = { 
    name: contactNameInput.value ,
    num: contactNumberInput.value ,
    email: contactEmailInput.value,
    address: contactAddressInput.value,
    group: contactGroupInput.value,     
    notes: contactNotesInput.value,                     
    fav: contactFavInput.checked,
    emarg: contactEmargInput.checked,
};
    ContactList.push(user);
    localStorage.setItem("ContactList" ,JSON.stringify(ContactList))
    console.log(ContactList);
    console.log(user);
    display()
};

function display(){
    var cartona = ``
    for (let i = 0; i < ContactList.length; i++) {
        cartona += `
        <div class="contact-card col-md-6 col-sm-6 p-2">
                            <div class="inner p-3 shadow rounded-4">
                                <div>
                                    <div class="d-flex gap-3 align-items-start">
                                        <img src="./images/cat.jpg " alt="contact image"
                                            class="rounded-4 col-md-6 w-25">
                                        <div>
                                            <h3 class="fs-5">${ContactList[i].name}</h3>
                                            <div class="d-flex align-items-center gap-2">
                                                <div class="bg-primary bg-opacity-10 py-1 px-2 fit-content rounded-3">
                                                    <i class="fa-solid fa-phone text-primary small"></i>
                                                </div>
                                                <span class="text-secondary fw-medium">${ContactList[i].num}</span>
                                            </div>
                                        </div>
                                    </div>
                                    <div class="pt-2 d-flex align-items-center gap-2">
                                        <div class="bg-main p-1 px-2 rounded-2 fit-content">
                                            <i class="fa-solid fa-envelope text-purple small"></i>
                                        </div>
                                        <span class="text-secondary">${ContactList[i].email}</span>
                                    </div>
                                    <div class="pt-2 d-flex align-items-center gap-2">
                                        <div class="bg-success bg-opacity-10 p-1 px-2 rounded-2 fit-content">
                                            <i class="fa-solid fa-location-dot text-success small"></i>
                                        </div>
                                        <span class="text-secondary">${ContactList[i].address}</span>
                                    </div>
                                    <div class="py-3">
                                        <div class="bg-main p-1 px-2 rounded-2 fit-content">
                                            <span class="small text-purple">${ContactList[i].group}</span>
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
                                            <button class="border-0 bg-transparent"><i
                                                    class="fa-regular fa-star text-secondary"></i></button>
                                            <button class="border-0 bg-transparent"><i
                                                    class="fa-regular fa-heart text-secondary"></i></button>
                                            <button class="border-0 bg-transparent"><i
                                                    class="fa-solid fa-pen text-secondary"></i></button>
                                            <button class="border-0 bg-transparent"><i
                                                    class="fa-solid fa-trash text-secondary"></i></button>
                                        </div>
                                    </div>
                                </div>
                            </div>
    </div>
        `
    }
    document.getElementById("contacts").innerHTML=cartona
}

function getFav(){
    for (let i = 0; i < ContactList.length; i++) {
        if(ContactList[i].contactFavInput) {
            contactFavList.push(ContactList[i])
        }
    }
    var cartona = ``
    for (let i = 0; i < contactFavList.length; i++) {
        cartona += `
        <div class="contact p-2 d-flex align-items-center justify-content-between gap-2 rounded-3">
            <img src="images/contact-image.jpg" alt="favorite image" class="rounded-2">
            <div class="contact-info me-auto">
                <h6 class="small fw-medium m-0">${contactFavList[i].name}</h6>
                <p class="text-secondary m-0">${contactFavList[i].num}</p>
            </div>
            <div
                class="call-bg bg-success bg-opacity-25 rounded-2 d-flex align-items-center justify-content-center">
                <i class="fa-solid fa-phone text-success"></i>
            </div>
            </div>`
    }
    document.getElementById("fav").innerHTML= cartona
}

function getEmarg() {
    for (let i = 0; i < ContactList.length; i++) {
        if(ContactList[i].emarg){
            contactEmarngList.push(ContactList[i])
        }
        
    }
}