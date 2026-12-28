                                        // ===== common JS =====
let getProducts = async (limit = 12) => {
    try {
        let res = await fetch(`https://dummyjson.com/products?limit=${limit}`)
        if (!res.ok) throw new Error('Request failed: ' + res.statusText);

        let data = await res.json();
        showProducts(data);
    } catch (err) {
        console.log(err.message);
    } finally {
        console.log('Request finished');
    }
};

document.addEventListener('load', getProducts());

function showProducts(data) {
    let html = '';

    data.products.forEach(product => {
        html += `<div class="col">
                    <div class="card shadow-sm pb-3 px-3">
                        <div class="thumbnail">
                            <img src="${product.thumbnail}" alt="${product.title}">
                        </div>
                        <div class="d-flex justify-content-between">
                            <p class="text-uppercase">${product.category}</p>
                            <p>${product.brand}</p>
                        </div>
                        <h2 class="h6">${product.title}</h2>
                        <p class="line-clamp-2">${product.description}</p>
                        <div class="d-flex justify-content-between">
                            <p>$${product.price}</p>
                            <p>${product.rating}</p>
                        </div>
                        <div class="d-flex justify-content-between">
                            <p>${product.availabilityStatus}</p>
                            <p class="text-lowercase">${product.stock} left</p>
                        </div>
                        <button type="button" class="btn btn-primary w-100 text-capitalize">view details</button>
                    </div>
                </div>`
    });

    document.getElementsByClassName('display-product')[0].innerHTML = html;
}