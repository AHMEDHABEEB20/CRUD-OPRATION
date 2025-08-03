var productNameInput = document.getElementById("productName");
var productPriceInput = document.getElementById("productPrice");
var productDescInput = document.getElementById("productDescription");
var productCategoryInput = document.getElementById("productCategory");
var productImageInput = document.getElementById("productImage");
var searchInput = document.getElementById("searchInput");
var updateBtn = document.getElementById("updateBtn");
var addBtn = document.getElementById("addBtn");
var productList = [];

if(localStorage.getItem(`products`) !== null){
    productList = JSON.parse(localStorage.getItem(`products`))
    displayProducts();
}
function addProduct(){
    let product = {
        name : productNameInput.value,
        price : productPriceInput.value,
        category : productCategoryInput.value,
        desc : productDescInput.value,
        image : `images/${productImageInput.files[0]?.name}`
    }
    productList.push(product);
    localStorage.setItem("products", JSON.stringify(productList));
    displayProducts();
    claerForm();
}
function claerForm(){
    productNameInput.value = null;    
    productPriceInput.value = null;
    productDescInput.value = null;
    productCategoryInput.value = null;
    productImageInput.value = null;    
}
function displayProducts(){
    let cartona = ``;
    for(var i = 0; i<productList.length; i++){
        cartona +=`<div class="col-md-3 my-card border-3">
            <div class="product card-body">
                <img src="${productList[i].image}" alt="">
                <h2 class="h4"> <span class="text-info">code : <span class="product-info">${productList[i].name}</span></span> </h2>
                <p><span class="text-info">desc : <span class="product-info">${productList[i].desc}</span></span></p>
                <p><span class=" border rounded-2 m-2 p-2 bg-bg-secondary text-bg-light text-success fw-bold">price : <span ">${productList[i].price}</span></span></p>
                <p><span class="text-info">category : <span class="product-info">${productList[i].category}</span></span></p>
            </div>
            <div class="card-footer text-center">
                <button onclick = "deleteProducts(${i})" class="btn btn-outline-danger">Delete<i class="fa-solid fa-trash-can"></i></button>
                <button onclick = "setFormForUpdate(${i})" class="btn btn-outline-warning ">Update<i class="fa-regular fa-pen-to-square"></i></button>
            </div>
        </div>`
    }
    document.getElementById("rowData").innerHTML = cartona;
}
function deleteProducts(del){
    productList.splice(del, 1);
    localStorage.setItem(`products`, JSON.stringify(productList));
    displayProducts();
}
function searchProduct(){

    var text = searchInput.value
    var cartona = ``;
    for(var i=0; i<productList.length; i++){
        if(productList[i].name.toLowerCase().includes(text.toLowerCase())){
            cartona +=`<div class="col-md-3 my-card border-3">
            <div class="product card-body">
                <img src="${productList[i].image}" alt="">
                <h2 class="h4"> <span class="text-info">code : <span class="product-info">${productList[i].name}</span></span> </h2>
                <p><span class="text-info">desc : <span class="product-info">${productList[i].desc}</span></span></p>
                <p><span class=" border rounded-2 m-2 p-2 bg-bg-secondary text-bg-light text-success fw-bold">price : <span ">${productList[i].price}</span></span></p>
                <p><span class="text-info">category : <span class="product-info">${productList[i].category}</span></span></p>
            </div>
            <div class="card-footer text-center">
                <button onclick = "deleteProducts(${i})" class="btn btn-outline-danger">Delete<i class="fa-solid fa-trash-can"></i></button>
                <button onclick = "setFormForUpdate(${i})" class="btn btn-outline-warning ">Update<i class="fa-regular fa-pen-to-square"></i></button>
            </div>
        </div>`
        }
    }
    document.getElementById("rowData").innerHTML = cartona;
}
var updatedIndex;
function setFormForUpdate(updateIndex){
    updatedIndex = updateIndex;
    addBtn.classList.add("d-none");
    updateBtn.classList.remove("d-none");
    productNameInput.value = productList[updateIndex].name;
    productPriceInput.value = productList[updateIndex].price;
    productCategoryInput.value = productList[updateIndex].category;
    productDescInput.value = productList[updateIndex].desc;
    productImageInput.value =productList[updateIndex].image;
}
function updateProducts(){
    addBtn.classList.remove("d-none");
    updateBtn.classList.add("d-none");
    productList[updatedIndex].name = productNameInput.value;
    productList[updatedIndex].price = productPriceInput.value;
    productList[updatedIndex].category = productCategoryInput.value;
    productList[updatedIndex].desc = productDescInput.value;
    productList[updatedIndex].image = `images/${productImageInput.files[0].name}`;
    displayProducts()
    localStorage.setItem("products", JSON.stringify(productList));
    claerForm();
}