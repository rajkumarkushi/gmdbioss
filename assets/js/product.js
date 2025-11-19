// Get slug from URL: product.html?id=growth-promoter-gel
const urlParams = new URLSearchParams(window.location.search);
const productId = urlParams.get("id");

// API endpoint (backend creates this)
const apiUrl = `/api/products/${productId}`;

async function loadProduct() {
  try {
    const res = await fetch(apiUrl);
    const data = await res.json();

    // Basic elements
    document.getElementById("pageTitle").innerText = data.title;
    document.getElementById("heroTitle").innerText = data.title;
    document.getElementById("productTitle").innerText = data.title;

    // Subtitle
    document.getElementById("heroSubtitle").innerText = data.subtitle;

    // Images
    document.getElementById("heroImg").src = data.banner_image;
    document.getElementById("productImg").src = data.product_image;

    // Composition
    document.getElementById("composition").innerText = data.composition;

    // Benefits list
    const benefitsList = document.getElementById("benefitsList");
    benefitsList.innerHTML = "";  
    data.benefits.forEach(b => {
      let li = document.createElement("li");
      li.innerText = b;
      benefitsList.appendChild(li);
    });

    // Dosage
    document.getElementById("dosage").innerText = data.dosage;

  } catch (error) {
    console.error("Error loading product:", error);
  }
}

loadProduct();
