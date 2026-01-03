let foodList = [
    { name: "ข้าวผัด", type: "จานเดียว", price: 45, img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRQqlEx0Bg0s6LtaQxJgITK1iUf9H9paEpPNg&s" },
    { name: "ผัดกะเพรา", type: "จานเดียว", price: 50, img: "https://www.maggi.co.th/sites/default/files/srh_recipes/c07747088f182ba6cfabe8be6724229e.jpg" },
    { name: "ต้มยำกุ้ง", type: "ของแกง", price: 120, img: "https://image.makewebcdn.com/makeweb/m_1920x0/HH9u8FNiT/BLOG000B1/thai_chili_tom_yam_soup.jpg" },
    { name: "แกงเขียวหวาน", type: "ของแกง", price: 80, img: "https://www.ajinomoto.co.th/storage/photos/shares/Recipe/Menu/3-19Greencurry/61a8f3939f40f.jpeg" },
    { name: "ส้มตำ", type: "ยำ", price: 40, img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSKsJ1KK3H8LeZk5E2NMLlH_rXqpyowFvL-rw&s" },
    { name: "ลาบหมู", type: "ยำ", price: 60, img: "https://static.thairath.co.th/media/dFQROr7oWzulq5Fa6rpMOnZ7qvx5h2vIBvenPj81tAZcIkzjz19kfGNlOmCbZrvSXTf.jpg" },
    { name: "ผัดไทย", type: "ก่วยเตี๋ยว", price: 50, img: "https://recipe.sgethai.com/wp-content/uploads/2025/03/cover-pad-thai.webp" },
    { name: "ก่วยเตี๋ยวเนื้อ", type: "ก่วยเตี๋ยว", price: 55, img: "https://www.เพื่อนแท้ร้านอาหาร.com/wp-content/uploads/2020/04/image0.jpeg" },
    { name: "ข้าวมันไก่", type: "จานเดียว", price: 50, img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTnGxJAs_zUEio2-YdqA71VO3AQlImXNTm4qg&s" },
    { name: "ข้าวหมูกรอบ", type: "จานเดียว", price: 55, img: "https://img.wongnai.com/p/1920x0/2021/03/16/130d314d9809413ea35273a68363368e.jpg" },
    { name: "ผัดซีอิ๊ว", type: "จานเดียว", price: 45, img: "https://www.pim.in.th/images/all-one-dish-food/stir-fried-rice-noodles-with-soy-sauce-and-pork/stir-fried-rice-noodles-with-soy-sauce-and-pork-05.jpg" },
    { name: "ข้าวต้มปลา", type: "จานเดียว", price: 60, img: "https://food.mthai.com/app/uploads/2018/10/Fish-Porridge.jpg" },
    { name: "แกงจืดเต้าหู้", type: "ของแกง", price: 40, img: "https://www.unileverfoodsolutions.co.th/dam/global-ufs/mcos/grit/italy/calcmenu/recipes/IT-recipes/rollatina-di-pollo-su-insalata-di-cereali-e-salsa-honey-mustard/LINE_ALBUM_Images%20for%20website_250423_2%20(1).jpg" },
    { name: "ผัดผักบุ้งไฟแดง", type: "ผัด", price: 40, img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTIv2PZsRnzBqxLVf-UeptKKV73jlEbld521g&s" },
    { name: "ไก่ทอด", type: "ทอด", price: 70, img: "https://www.maggi.co.th/sites/default/files/srh_recipes/22083cfb8eb29281fa1992e9aa589423.jpeg" },
    { name: "ปลาทอด", type: "ทอด", price: 90, img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQXV_1yiZZ-sJ0vOSylrkjDL972wI73DAbEqQ&s" },
    { name: "ยำวุ้นเส้น", type: "ยำ", price: 50, img: "https://recipe.sgethai.com/wp-content/uploads/2025/09/09092025-spicy-glass-noodle-salad-02.webp" },
    { name: "ข้าวเปล่า", type: "ข้าว", price: 10, img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS0-PGGVuC2Yh7J7U-6JD1ZoPV3bq4UdfvVwQ&s" },
    { name: "น้ำเปล่า", type: "เครื่องดื่ม", price: 10, img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRlaAbbmD0UFHCjX6BgTXCjx-wdEvGFsgdqIw&s" },
    { name: "น้ำอัดลม", type: "เครื่องดื่ม", price: 20, img: "https://inwfile.com/s-gg/htzam0.jpg" }
];
let cart = [];
function displayFoodItems() {
    const list = document.getElementById('foodlist');

    for (let i = 0; i < foodList.length; i++) {

        const foodItem = document.createElement('div');
        foodItem.className =
            'food-item border border-red-500 p-4 mb-3 rounded-lg ' +
            'hover:bg-red-500/10 transition-all duration-200';

        foodItem.innerHTML = `
        <div class="flex items-center gap-3 mb-2">
            <img src="${foodList[i].img}" class="w-12 h-12 object-cover rounded"/>
            <div class="flex-1 text-left">
            <div class="font-semibold">${foodList[i].name}</div>
            <div class="text-xs text-gray-400">${foodList[i].type}</div>
            </div>
            <div class="font-bold text-red-400">${foodList[i].price} ฿</div>
        </div>
        <div class="border-t border-white/20 my-2"></div>
`;

        const addCart = document.createElement('button');
        addCart.className =
            'bg-red-500 hover:bg-red-600 active:scale-95 ' +
            'text-white py-1 rounded-lg w-full transition';
        addCart.innerText = '+เพิ่มใส่ตะกร้า';

        addCart.addEventListener("click", () => {
            addToCart(foodList[i]);
        });

        foodItem.appendChild(addCart);
        list.appendChild(foodItem);
    }
}

function addToCart(food) {
    const index = cart.findIndex(item => item.name === food.name);

    if (index !== -1) {
        cart[index].qty += 1;
        cart[index].not += 1;
        cart[index].nop += 1;
    } else {
        cart.push({
            img: food.img,
            name: food.name,
            type: food.type,
            price: food.price,
            qty: 1,
            not: 0,
            nop: 0
        });
    }
    renderCart();
}
function renderCart() {
    const cartDiv = document.getElementById("cart");
    const amountDiv = document.getElementById("amount");
    const totalDiv = document.getElementById("total-price");

    cartDiv.innerHTML = "";

    let totalQty = 0;
    let totalPrice = 0;

    cart.forEach(item => {
        totalQty += item.qty;
        totalPrice += item.price * item.qty;

        const row = document.createElement("div");
        row.className = "grid grid-cols-2 p-2 border-2 border-white rounded";

        row.innerHTML = `
        <div class="flex gap-2">
            <img src="${item.img}" class="w-10 h-10 object-cover rounded"/>
            <div>
                <div class="font-medium">${item.name}</div>
                <div class="text-xs text-gray-400">${item.type}</div>
            </div>
        </div>
        <div class="text-right">
            <div class="text-sm">${item.price} × ${item.qty}</div>
            <div class="font-bold text-red-400">${item.price * item.qty} ฿</div>
        </div>
        `;

        cartDiv.appendChild(row);
    });

    amountDiv.innerHTML = `
        <span class="text-gray-400">${cart.length}</span>
        <span class="text-gray-400">${totalQty}</span>
    `;

    totalDiv.innerHTML = `
        <span class="text-gray-400">${totalPrice}</span>
        <span class="text-gray-400">${totalPrice}</span>
    `;
}

function clearCart() {
    cart = [];
    renderCart();
}



window.onload = () => {
    displayFoodItems();
    renderCart();
};
