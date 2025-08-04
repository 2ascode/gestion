console.log('toto');

class Products{
  constructor(){
    this.products = []
  }
  initProduct(){
    const products = localStorage.getItem('products')
    
    if(!products){
      localStorage.setItem('products', JSON.stringify([]))
    }else{
      this.products = JSON.parse(products)
    }
  }

  addProduct(){
    const addProductForm = document.querySelector("form#addProduct")
    if(addProductForm){
      addProductForm.addEventListener('submit', e=>{
        e.preventDefault()
        const nameField = addProductForm.querySelector("input[name='name']")
        const priceField = addProductForm.querySelector("input[name='price']")
        const qteField = addProductForm.querySelector("input[name='qte']")

        if(nameField.value == "" || priceField.value == "" || qteField.value == ""){
          alert("Veuillez remplir tous les champs.")
          return
        }

        const product = {
          id: this.products.length+1,
          name: nameField.value,
          price: priceField.value,
          qte: qteField.value,
          total_price: priceField.value * qteField.value
        }

        this.products.push(product)
        localStorage.setItem("products", JSON.stringify(this.products))

        nameField.value = ""
        priceField.value = ""
        qteField.value = ""
        
      })
    }

  }

  displayProducts(){
    const productsListTag = document.getElementById("productsList")
    if(productsListTag){
      productsListTag.innerHTML = ""
      console.log(this.products)
      let content = ``
      if(this.products.length>0){
        this.products.forEach(item => {
          content += `
            <tr>
              <td>${item.name}</td>
              <td>${item.price}</td>
              <td>${item.qte}</td>
              <td>${item.total_price}</td>
              <td>
                <div class="action">
                  <a href="/edit_product.html?id=${item.id}">Edit</a>
                  <a href="#" class="delete_product" data-product-id=${item.id}>Delete</a>
                </div>
              </td>
            </tr>
          `
        })
        productsListTag.innerHTML = content
      }else{
        productsListTag.innerHTML = `
          <tr>
            <td colspan="5">
              <p class="emptydata">Aucune information disponible</p>
            </td>
          </tr>
        `
      }
      
    }
  }

  editProduct(){
    const urlParams = new URLSearchParams(window.location.search)
    const id = urlParams.get('id')
    
    const product = this.products.find(item => item.id == id)
    
    const nameField = document.querySelector("input[name='name']")
    const priceField = document.querySelector("input[name='price']")
    const qteField = document.querySelector("input[name='qte']")
    nameField.value = product.name
    priceField.value = product.price
    qteField.value = product.qte

    const editProductForm = document.querySelector("form#editProduct")
    if(editProductForm){
      editProductForm.addEventListener('submit', e=>{
        e.preventDefault()

        if(nameField.value == "" || priceField.value == "" || qteField.value == ""){
          alert("Veuillez remplir tous les champs.")
          return
        }

        product.name = nameField.value,
        product.price = priceField.value,
        product.qte = qteField.value,
        product.total_price = priceField.value * qteField.value

        localStorage.setItem("products", JSON.stringify(this.products))

        window.location.href = "/product.html"
        
      })
    }
  }

  deleteProduct(){
    const deleteProductTag = document.querySelectorAll('a.delete_product')
    if(deleteProductTag){
      deleteProductTag.forEach(item=>{
        item.addEventListener('click', e=>{
          e.preventDefault()
          const currentAttribute = e.target.getAttribute("data-product-id")
          const filterProducts = this.products.filter(p => p.id != currentAttribute)
          localStorage.setItem("products", JSON.stringify(filterProducts))
          location.reload()
          
        })
      })
    }
  }

}

const products = new Products()
products.initProduct()

const pathname = window.location.pathname

if(pathname == "/add_product.html"){
  products.addProduct()
}
if(pathname == "/product.html"){
  products.displayProducts()
  products.deleteProduct()
}
if(pathname == "/edit_product.html"){
  products.editProduct()
}