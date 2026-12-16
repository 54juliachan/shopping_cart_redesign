// ==========================================
// 1. 跨頁面共享購物車系統 (localStorage + 預設 10 件不同商店商品)
// ==========================================
const CART_STORAGE_KEY = 'shein_sim_cart_v2';

// 預設 10 件來自不同商店的商品資料（已將重複的 id 修正為唯一值）
const defaultCartData = [
    {
        storeId: "store-brenvor",
        storeName: "BRENVOR",
        items: [
            {
                id: 1001,
                title: "波士頓卡車帽，個人化字母做舊水洗刺繡棒球帽，街頭時尚五片帽，戶外防曬休閒帽，適合春季、秋季、旅行、海灘等場合。",
                variant: "黑色 / F",
                variantColor: "#000000",
                price: 99,
                originalPrice: 127,
                quantity: 1,
                image: "img/other/cart_001.png",
                selected: true
            }
        ]
    },
    {
        storeId: "store-manfinity-emrg",
        storeName: "Manfinity EMRG",
        items: [
            {
                id: 1002,
                title: "極簡百搭高級純色仿羊絨細流蘇圍巾，時尚柔軟披肩，保暖護頸，適合搭配與裝飾",
                variant: "白色 / F",
                variantColor: "#e5e5e5",
                price: 179,
                originalPrice: 248,
                quantity: 1,
                image: "img/other/cart_002.png",
                selected: false
            },
            {
                id: 1004,
                title: "灰藍格紋流蘇圍巾，英式復古加厚保暖頸圍，百搭商務大衣，禮物首選",
                variant: "杏色 / S",
                variantColor: "#fde68a",
                price: 245,
                originalPrice: 350,
                quantity: 1,
                image: "img/other/cart_004.png",
                selected: false
            }
        ]
    },
    {
        storeId: "store-dazy-spice",
        storeName: "Dazy SPICE",
        items: [
            {
                id: 1003,
                title: "大學休閒街頭風寬鬆百搭情侶寬腿牛仔褲",
                variant: "藍色 / M",
                variantColor: "#397098",
                price: 301,
                originalPrice: 417,
                quantity: 1,
                image: "img/other/cart_003.png",
                selected: false
            }
        ]
    },
    {
        storeId: "store-daypath",
        storeName: "Daypath",
        items: [
            {
                id: 1011,
                title: "極簡純色復古斜挎托特包 休閒日常通勤旅行學生包",
                variant: "黑色 / F",
                variantColor: "#000000",
                price: 224,
                originalPrice: 385,
                quantity: 1,
                image: "img/other/cart_005.png",
                selected: false
            }
        ]
    },
    {
        storeId: "store-sumwon",
        storeName: "SUMWON",
        items: [
            {
                id: 1012,
                title: "時尚純色單肩包 個性休閒斜挎包 大容量餃子包 韓系時尚後背包",
                variant: "藍色 / M",
                variantColor: "#397098",
                price: 301,
                originalPrice: 417,
                quantity: 1,
                image: "img/other/cart_006.png",
                selected: false
            }
        ]
    },
    {
        storeId: "store-manfinity-hypemode",
        storeName: "Manfinity Hypemode",
        items: [
            {
                id: 1005,
                title: "字母圖案圓領毛衣，秋冬款長袖上衣，學院風校外街頭穿搭",
                variant: "深藍色 / M",
                variantColor: "#062a54",
                price: 420,
                originalPrice: 590,
                quantity: 1,
                image: "img/other/cart_007.png",
                selected: false
            },
            {
                id: 1006,
                title: "男士圖案毛衣，秋冬款，長袖上衣",
                variant: "藍白色 / L",
                variantColor: "#f5f5f4",
                price: 298,
                originalPrice: 570,
                quantity: 1,
                image: "img/other/cart_008.png",
                selected: false
            }
        ]
    },
    {
        storeId: "store-manfinity-brenvor",
        storeName: "Manfinity BRENVOR",
        items: [
            {
                id: 1007,
                title: "新款可折疊購物袋，适合日常購物與雜貨",
                variant: "黑色 / F",
                variantColor: "#000000",
                price: 385,
                originalPrice: 520,
                quantity: 1,
                image: "img/other/cart_009.png",
                selected: false
            }
        ]
    },
    {
        storeId: "store-inawly",
        storeName: "INAWLY",
        items: [
            {
                id: 1008,
                title: "街頭風字母印花寬鬆衛衣",
                variant: "深灰色 / L",
                variantColor: "#52525b",
                price: 310,
                originalPrice: 450,
                quantity: 1,
                image: "img/other/cart_010.png",
                selected: false
            }
        ]
    },
    {
        storeId: "store-romwe",
        storeName: "ROMWE",
        items: [
            {
                id: 1009,
                title: "ROMWE Street Life 休閒寬鬆圓領長袖套頭毛衣，秋冬",
                variant: "卡其色 / M",
                variantColor: "#d6d3d1",
                price: 349,
                originalPrice: 480,
                quantity: 1,
                image: "img/other/cart_011.png",
                selected: false
            }
        ]
    },
    {
        storeId: "store-inawly",
        storeName: "INAWLY",
        items: [
            {
                id: 1010,
                title: "休閒毛茸茸運動撞色拼接賽車連帽衛衣，秋冬長袖上衣，Y2K復古寬鬆街頭風，適合假期穿著",
                variant: "經典黑 / 均碼",
                variantColor: "#171717",
                price: 229,
                originalPrice: 320,
                quantity: 1,
                image: "img/other/cart_012.png",
                selected: false
            }
        ]
    }
];

// 顏色名稱與圓點色碼對照表
const VARIANT_COLOR_HEX = {
    '黑色': '#1f2937',
    '經典黑': '#171717',
    '深灰色': '#52525b',
    '灰色': '#9ca3af',
    '淺灰色': '#d1d5db',
    '白色': '#f5f5f4',
    '藍白色': '#e0f2fe',
    '棕色': '#78350f',
    '卡其色': '#d6d3d1',
    '杏色': '#fde68a',
    '紅色': '#b91c1c',
    '粉色': '#f9a8d4',
    '藍色': '#397098',
    '深藍色': '#062a54',
    '淺藍色': '#93c5fd'
};

// 從 localStorage 讀取購物車資料（若無紀錄則初始化預設 10 件商品）
function loadCartData() {
    try {
        const saved = localStorage.getItem(CART_STORAGE_KEY);
        if (saved) {
            const parsed = JSON.parse(saved);
            if (Array.isArray(parsed)) return parsed;
        }
    } catch (e) {
        console.error('讀取購物車失敗:', e);
    }
    saveCartData(defaultCartData);
    return JSON.parse(JSON.stringify(defaultCartData));
}

// 儲存購物車資料並同步更新所有頁面上的紅底白字徽章
function saveCartData(data) {
    try {
        localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(data));
    } catch (e) {
        console.error('儲存購物車失敗:', e);
    }
    updateCartBadges(data);
}

// 計算購物車內所有商品的真實總件數並更新紅底白字數字
function updateCartBadges(data = cartData) {
    const totalQty = data.reduce((sum, store) => {
        return sum + store.items.reduce((s, item) => s + (Number(item.quantity) || 1), 0);
    }, 0);

    // 更新 product_details_xxx.html 右上角紅底白字徽章
    const headerBadge = document.getElementById('header-cart-badge');
    if (headerBadge) {
        headerBadge.textContent = totalQty;
    }

    // 更新其他頁面的購物車徽章（例如 search_results_*.html 懸浮購物車）
    const genericBadge = document.getElementById('cart-badge');
    if (genericBadge) {
        genericBadge.textContent = totalQty;
    }

    // 更新 cart.html 頂部購物車總件數標示
    const totalCountBadge = document.getElementById('total-count-badge');
    if (totalCountBadge) {
        totalCountBadge.textContent = `(${totalQty})`;
    }

    // 更新 cart.html 底部導覽列的紅底白字徽章（超過 99 件顯示 99+）
    const bottomBadge = document.getElementById('bottom-cart-badge');
    if (bottomBadge) {
        bottomBadge.textContent = totalQty > 99 ? '99+' : totalQty;
        bottomBadge.style.display = totalQty > 0 ? 'inline-block' : 'none';
    }
}

let cartData = loadCartData();

// 渲染購物車介面 (cart.html / cart.html)
function renderCart() {
    const container = document.getElementById('cart-items-container');
    updateCartBadges(cartData);
    if (!container) return; // 非購物車頁面僅更新徽章後直接返回

    container.innerHTML = '';

    // 過濾掉已無商品的空商店
    const activeStores = cartData.filter(store => store.items && store.items.length > 0);

    activeStores.forEach(store => {
        const storeSection = document.createElement('div');
        storeSection.className = 'bg-white rounded-lg p-3 mb-2.5 shadow-sm';
        const isStoreSelected = store.items.length > 0 && store.items.every(i => i.selected);

        let storeHtml = `
            <div class="flex items-center space-x-2.5 mb-3">
                <input type="checkbox" class="custom-checkbox" 
                    ${isStoreSelected ? 'checked' : ''} 
                    onchange="toggleStoreSelect('${store.storeId}', this.checked)">
                <div class="flex items-center font-bold text-sm text-textDark cursor-pointer" onclick="toggleStoreSelect('${store.storeId}', ${!isStoreSelected})">
                    <i class="fa-solid fa-store mr-1.5 text-xs text-gray-800"></i>
                    <span class="font-bold text-sm">${store.storeName}</span>
                    <i class="fa-solid fa-chevron-right text-[10px] ml-1 text-gray-500"></i>
                </div>
            </div>
            <div class="space-y-4">
        `;

        store.items.forEach(item => {
            const pId = item.productId ? String(item.productId) : '';
            storeHtml += `
                <div class="flex items-start space-x-2.5">
                    <div class="pt-7">
                        <input type="checkbox" class="custom-checkbox" 
                            ${item.selected ? 'checked' : ''} 
                            onchange="toggleItemSelect(${item.id}, this.checked)">
                    </div>
                    <div onclick="goToProductDetail('${pId}')" class="relative w-20 h-24 flex-shrink-0 bg-gray-100 rounded-sm overflow-hidden cursor-pointer">
                        <img src="${item.image}" alt="${item.title}" class="w-full h-full object-cover">
                        <span class="absolute top-1 left-1 bg-black/20 text-white p-0.5 rounded backdrop-blur-xs flex items-center justify-center w-4 h-4">
                            <i class="fa-solid fa-rotate text-[9px]"></i>
                        </span>
                    </div>
                    <div class="flex-1 min-w-0 flex flex-col justify-between h-24 py-0.5">
                        <div>
                            <div class="flex items-start justify-between">
                                <h3 onclick="goToProductDetail('${pId}')" class="text-xs text-textDark line-clamp-1 pr-1 font-normal cursor-pointer hover:underline">${item.title}</h3>
                                <button onclick="event.stopPropagation(); deleteItem(${item.id})" class="text-gray-600 hover:text-red-500 transition px-1">
                                    <i class="fa-regular fa-trash-can text-xs"></i>
                                </button>
                            </div>
                            <button type="button" onclick="event.stopPropagation(); openVariantModal(${item.id})" class="inline-flex items-center bg-gray-50 hover:bg-gray-100 active:scale-95 transition text-textMuted text-[10px] px-1.5 py-0.5 rounded mt-1 cursor-pointer">
                                <span class="w-2 h-2 rounded-full mr-1 inline-block" style="background-color: ${item.variantColor}"></span>
                                <span>${item.variant}</span>
                                <i class="fa-solid fa-chevron-right text-[8px] ml-1 text-gray-400"></i>
                            </button>
                        </div>
                        <div class="flex items-baseline justify-between">
                            <div class="flex items-baseline space-x-0.5">
                                <span class="text-[10px] font-bold text-brandRed">NT $</span>
                                <span class="text-lg font-bold text-brandRed leading-none">${item.price}</span>
                                <span class="text-[10px] text-textLight line-through ml-1">NT $${item.originalPrice}</span>
                            </div>
                            <div class="relative inline-block">
                                <select onchange="updateQuantity(${item.id}, this.value)" class="appearance-none bg-gray-100 text-xs font-medium pl-2.5 pr-5 py-0.5 rounded text-textDark border-none focus:outline-none cursor-pointer">
                                    ${[1,2,3,4,5,6,7,8,9,10].map(qty => `<option value="${qty}" ${Number(item.quantity) === qty ? 'selected' : ''}>${qty}</option>`).join('')}
                                </select>
                                <i class="fa-solid fa-chevron-down text-[8px] text-gray-600 absolute right-1.5 top-2 pointer-events-none"></i>
                            </div>
                        </div>
                    </div>
                </div>
            `;
        });

        storeHtml += `</div>`;
        storeSection.innerHTML = storeHtml;
        container.appendChild(storeSection);
    });

    const allItems = getAllItems();
    const allSelected = allItems.length > 0 && allItems.every(i => i.selected);
    const selectAllTop = document.getElementById('select-all-top');
    if (selectAllTop) selectAllTop.checked = allSelected;

    updateTotals();
}

// 從購物車點擊商品跳轉至對應的商品詳情頁
function goToProductDetail(productId) {
    if (!productId) {
        showToast('此預設範例商品暫無詳情頁', 'fa-circle-info', 'text-amber-400');
        return;
    }
    const targetUrl = `product_details_${productId}.html`;
    openProductDetail(targetUrl);
}

function getAllItems() {
    return cartData.flatMap(s => s.items);
}

function toggleSelectAll(checked) {
    cartData.forEach(store => store.items.forEach(item => item.selected = checked));
    saveCartData(cartData);
    renderCart();
}

function toggleStoreSelect(storeId, checked) {
    const store = cartData.find(s => s.storeId === storeId);
    if (store) store.items.forEach(item => item.selected = checked);
    saveCartData(cartData);
    renderCart();
}

function toggleItemSelect(itemId, checked) {
    const item = getAllItems().find(i => i.id === itemId);
    if (item) item.selected = checked;
    saveCartData(cartData);
    renderCart();
}

function updateQuantity(itemId, newQty) {
    const item = getAllItems().find(i => i.id === itemId);
    if (item) item.quantity = parseInt(newQty, 10) || 1;
    saveCartData(cartData);
    updateTotals();
}

function deleteItem(itemId) {
    cartData.forEach(store => store.items = store.items.filter(i => i.id !== itemId));
    cartData = cartData.filter(store => store.items.length > 0);
    saveCartData(cartData);
    renderCart();
}

function updateTotals() {
    let totalAmount = 0;
    getAllItems().forEach(item => {
        if (item.selected) totalAmount += (Number(item.price) || 0) * (Number(item.quantity) || 1);
    });
    const grandTotal = document.getElementById('grand-total');
    if (grandTotal) grandTotal.textContent = totalAmount.toLocaleString();
}

function changeAddress() {
    const addrEl = document.getElementById('address-text');
    if (!addrEl) return;
    const newAddr = prompt("請輸入新的配送地址：", addrEl.textContent);
    if (newAddr && newAddr.trim() !== "") addrEl.textContent = newAddr.trim();
}

function checkout() {
    const selectedItems = getAllItems().filter(i => i.selected);
    if (selectedItems.length === 0) {
        showToast('請先勾選要結帳的商品！', 'fa-circle-exclamation', 'text-amber-400');
        return;
    }
    saveCartData(cartData);
    window.location.href = 'checkout.html';
}

// ==========================================
// 2. 商品詳情頁交互邏輯與 products.json 動態載入
// ==========================================
let colorImageGalleries = {
    '黑色': [
        'img/coat/coat01/101-black01.png',
        'img/coat/coat01/101-black02.png',
        'img/coat/coat01/101-black03.png',
        'img/coat/coat01/101-black04.png',
        'img/coat/coat01/101-black05.png',
        'img/coat/coat01/101-black06.png',
        'img/coat/coat01/101-black07.png'
    ],
    '棕色': [
        'img/coat/coat01/101-brown01.png',
        'img/coat/coat01/101-brown02.png',
        'img/coat/coat01/101-brown03.png',
        'img/coat/coat01/101-brown04.png',
        'img/coat/coat01/101-brown05.png',
        'img/coat/coat01/101-brown06.png',
        'img/coat/coat01/101-brown07.png'
    ],
    '灰色': [
        'img/coat/coat01/101-gray01.webp',
        'img/coat/coat01/101-gray02.avif',
        'img/coat/coat01/101-gray03.avif',
        'img/coat/coat01/101-gray04.avif',
        'img/coat/coat01/101-gray05.avif',
        'img/coat/coat01/101-gray06.avif',
        'img/coat/coat01/101-gray07.avif',
        'img/coat/coat01/101-gray08.avif'
    ],
    '紅色': [
        'img/coat/coat01/101-red01.png',
        'img/coat/coat01/101-red02.png',
        'img/coat/coat01/101-red03.png',
        'img/coat/coat01/101-red04.png',
        'img/coat/coat01/101-red05.png',
        'img/coat/coat01/101-red06.png',
        'img/coat/coat01/101-red07.png'
    ]
};

async function initProductDetailPage() {
    const carousel = document.getElementById('image-carousel');
    if (!carousel) return;

    const match = window.location.pathname.match(/product_details_(\d+)\.html/);
    const productId = match ? match[1] : '101';

    try {
        const res = await fetch('products.json');
        if (!res.ok) return;
        const allProducts = await res.json();
        const product = allProducts[productId];
        if (!product) return;

        if (product.pageTitle) document.title = product.pageTitle;

        const priceEl = document.getElementById('product-price');
        if (priceEl && product.price !== undefined) priceEl.textContent = product.price;

        const origPriceEl = document.getElementById('product-original-price');
        if (origPriceEl && product.originalPrice !== undefined) origPriceEl.textContent = `NT$ ${product.originalPrice}`;

        const badgeEl = document.getElementById('product-badge');
        if (badgeEl) {
            if (product.badge) {
                badgeEl.textContent = product.badge;
                badgeEl.classList.remove('hidden');
            } else {
                badgeEl.classList.add('hidden');
            }
        }

        const titleTextEl = document.getElementById('product-title-text');
        if (titleTextEl && product.title) {
            titleTextEl.textContent = product.title;
        } else {
            const titleEl = document.getElementById('product-title');
            if (titleEl && product.title) titleEl.textContent = product.title;
        }

        const storeLogoEl = document.getElementById('product-store-logo');
        if (storeLogoEl && product.storeLogo) {
            storeLogoEl.src = product.storeLogo;
            storeLogoEl.alt = `${product.storeName || ''} Logo`;
        }
        const storeNameEl = document.getElementById('product-store-name');
        if (storeNameEl && product.storeName) storeNameEl.textContent = product.storeName;

        const storeStatsEl = document.getElementById('product-store-stats');
        if (storeStatsEl && product.storeStats) storeStatsEl.textContent = product.storeStats;

        if (Array.isArray(product.colors) && product.colors.length > 0) {
            const newGalleries = {};
            product.colors.forEach(c => {
                newGalleries[c.name] = c.images || (c.swatch ? [c.swatch] : []);
            });
            colorImageGalleries = newGalleries;

            const defaultColorObj = product.colors.find(c => c.name === product.defaultColor) || product.colors[0];
            const activeColorName = defaultColorObj.name;

            const colorTextEl = document.getElementById('selected-color-text');
            if (colorTextEl) colorTextEl.textContent = activeColorName;

            const colorSection = document.getElementById('color-selector-section');
            const colorOptionsContainer = document.getElementById('color-options-container');

            if (product.colors.length <= 1) {
                if (colorSection) colorSection.classList.add('hidden');
            } else {
                if (colorSection) colorSection.classList.remove('hidden');
                if (colorOptionsContainer) {
                    colorOptionsContainer.innerHTML = product.colors.map(c => {
                        const isActive = c.name === activeColorName;
                        const swatchSrc = c.swatch || (c.images && c.images[0]) || '';
                        return `
                            <button onclick="selectColor(this, '${c.name}', '${swatchSrc}')" class="color-option ${isActive ? 'active' : ''} w-14 h-16 rounded border-2 border-transparent overflow-hidden flex-shrink-0 relative">
                                <img src="${swatchSrc}" alt="${c.name}" class="w-full h-full object-cover">
                            </button>
                        `;
                    }).join('');
                }
            }

            const initialImages = colorImageGalleries[activeColorName] || [];
            if (initialImages.length > 0) {
                carousel.innerHTML = initialImages.map((src, index) => `
                    <div class="w-full h-full flex-shrink-0 snap-center">
                        <img ${index === 0 ? 'id="main-product-img"' : ''} src="${src}" alt="${product.storeName || ''} ${activeColorName} ${index + 1}" class="w-full h-full object-cover">
                    </div>
                `).join('');
                carousel.scrollLeft = 0;
                const indicator = document.getElementById('carousel-page-indicator');
                if (indicator) indicator.textContent = `1/${initialImages.length}`;
            }
        }

        if (Array.isArray(product.sizes) && product.sizes.length > 0) {
            const activeSize = product.sizes.includes(product.defaultSize) ? product.defaultSize : product.sizes[0];
            const sizeTextEl = document.getElementById('selected-size-text');
            if (sizeTextEl) sizeTextEl.textContent = activeSize;

            const sizeContainer = document.getElementById('size-options-container');
            if (sizeContainer) {
                sizeContainer.innerHTML = product.sizes.map(sz => `
                    <button onclick="selectSize(this, '${sz}')" class="size-option ${sz === activeSize ? 'active' : ''} border border-gray-300 py-1.5 rounded text-xs font-medium text-center">${sz}</button>
                `).join('');
            }
        }

        if (product.summaryDetails) {
            const setElText = (id, val) => {
                const el = document.getElementById(id);
                if (el && val) el.textContent = val;
            };
            setElText('detail-summary-material', product.summaryDetails.material);
            setElText('detail-summary-composition', product.summaryDetails.composition);
            setElText('detail-summary-style', product.summaryDetails.style);
            setElText('detail-summary-pattern', product.summaryDetails.pattern);
        }

        if (product.specs && typeof product.specs === 'object') {
            const specListEl = document.getElementById('spec-modal-list');
            if (specListEl) {
                specListEl.innerHTML = Object.entries(product.specs).map(([key, val]) => {
                    if (key === '顏色') {
                        return `<div class="flex py-3"><span class="w-36 text-textMuted flex-shrink-0">${key}:</span><span id="spec-modal-color" class="text-textDark">${val}</span></div>`;
                    }
                    if (key === 'SKU' || key === '商品編號') {
                        return `
                            <div class="flex py-3 items-center">
                                <span class="w-36 text-textMuted flex-shrink-0">${key}:</span>
                                <div class="flex items-center space-x-1.5 text-textDark">
                                    <span>${val}</span>
                                    <button type="button" onclick="copySpecCode('${val}')" class="text-gray-500 hover:text-black p-0.5 cursor-pointer" title="複製 ${key}">
                                        <i class="fa-regular fa-copy text-xs"></i>
                                    </button>
                                </div>
                            </div>
                        `;
                    }
                    return `<div class="flex py-3"><span class="w-36 text-textMuted flex-shrink-0">${key}:</span><span class="text-textDark">${val}</span></div>`;
                }).join('');
            }
        }
    } catch (err) {
        console.error('載入 products.json 失敗:', err);
    }
}

function updateCarouselPage(container) {
    const width = container.offsetWidth;
    const indicator = document.getElementById('carousel-page-indicator');
    const totalSlides = container.children.length || 8;
    if (width > 0 && indicator) {
        const currentPage = Math.round(container.scrollLeft / width) + 1;
        indicator.textContent = `${currentPage}/${totalSlides}`;
    }
}

function selectColor(element, colorName, fallbackImageUrl) {
    document.querySelectorAll('.color-option').forEach(el => el.classList.remove('active'));
    element.classList.add('active');

    const colorText = document.getElementById('selected-color-text');
    if (colorText) colorText.textContent = colorName;

    const carousel = document.getElementById('image-carousel');
    const gallery = colorImageGalleries[colorName] || (fallbackImageUrl ? [fallbackImageUrl] : []);

    if (carousel && gallery.length > 0) {
        carousel.innerHTML = gallery.map((src, index) => `
            <div class="w-full h-full flex-shrink-0 snap-center">
                <img ${index === 0 ? 'id="main-product-img"' : ''} src="${src}" alt="${colorName} ${index + 1}" class="w-full h-full object-cover">
            </div>
        `).join('');

        carousel.scrollLeft = 0;
        const indicator = document.getElementById('carousel-page-indicator');
        if (indicator) {
            indicator.textContent = `1/${gallery.length}`;
        }
    }
}

function openDeliveryModal() {
    const backdrop = document.getElementById('delivery-modal-backdrop');
    const sheet = document.getElementById('delivery-modal');
    if (!backdrop || !sheet) return;
    backdrop.classList.remove('hidden');
    setTimeout(() => {
        backdrop.classList.remove('opacity-0');
        sheet.classList.remove('hidden-sheet');
    }, 10);
    document.body.style.overflow = 'hidden';
}

function closeDeliveryModal() {
    const backdrop = document.getElementById('delivery-modal-backdrop');
    const sheet = document.getElementById('delivery-modal');
    if (!backdrop || !sheet) return;
    sheet.classList.add('hidden-sheet');
    backdrop.classList.add('opacity-0');
    setTimeout(() => {
        backdrop.classList.add('hidden');
        document.body.style.overflow = '';
    }, 300);
}

function openReviewModal(filterType) {
    const backdrop = document.getElementById('review-modal-backdrop');
    const sheet = document.getElementById('review-modal');
    if (!backdrop || !sheet) return;

    if (filterType) {
        const targetBtn = document.querySelector(`.review-filter-btn[onclick*="'${filterType}'"]`);
        if (targetBtn) filterReviews(filterType, targetBtn);
    }

    backdrop.classList.remove('hidden');
    setTimeout(() => {
        backdrop.classList.remove('opacity-0');
        sheet.classList.remove('hidden-sheet');
    }, 10);
    document.body.style.overflow = 'hidden';
}

function closeReviewModal() {
    const backdrop = document.getElementById('review-modal-backdrop');
    const sheet = document.getElementById('review-modal');
    if (!backdrop || !sheet) return;
    sheet.classList.add('hidden-sheet');
    backdrop.classList.add('opacity-0');
    setTimeout(() => {
        backdrop.classList.add('hidden');
        document.body.style.overflow = '';
    }, 300);
}

function openSpecModal() {
    const backdrop = document.getElementById('spec-modal-backdrop');
    const sheet = document.getElementById('spec-modal');
    if (!backdrop || !sheet) return;

    const currentColor = document.getElementById('selected-color-text')?.textContent.trim();
    const specColorEl = document.getElementById('spec-modal-color');
    if (currentColor && specColorEl) {
        specColorEl.textContent = currentColor;
    }

    backdrop.classList.remove('hidden');
    sheet.classList.remove('pointer-events-none');
    setTimeout(() => {
        backdrop.classList.remove('opacity-0');
        sheet.classList.remove('translate-y-full');
    }, 10);
    document.body.style.overflow = 'hidden';
}

function closeSpecModal() {
    const backdrop = document.getElementById('spec-modal-backdrop');
    const sheet = document.getElementById('spec-modal');
    if (!backdrop || !sheet) return;

    sheet.classList.add('translate-y-full', 'pointer-events-none');
    backdrop.classList.add('opacity-0');
    setTimeout(() => {
        backdrop.classList.add('hidden');
        document.body.style.overflow = '';
    }, 300);
}

function copySpecCode(code) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(code).then(() => {
            showToast(`已複製：${code}`, 'fa-check', 'text-emerald-400');
        });
    } else {
        alert(`已複製：${code}`);
    }
}

function selectSize(element, sizeName) {
    document.querySelectorAll('.size-option').forEach(el => el.classList.remove('active'));
    element.classList.add('active');
    const sizeText = document.getElementById('selected-size-text');
    if (sizeText) sizeText.textContent = sizeName;
}

let isWishlisted = false;
function toggleWishlist() {
    isWishlisted = !isWishlisted;
    const icon = document.getElementById('wishlist-icon');
    const modalIcon = document.querySelector('#modal-wishlist-btn i');
    if (isWishlisted) {
        if (icon) icon.className = 'fa-solid fa-heart text-base text-brandRed';
        if (modalIcon) modalIcon.className = 'fa-solid fa-heart text-xl text-brandRed';
    } else {
        if (icon) icon.className = 'fa-regular fa-heart text-base text-gray-700';
        if (modalIcon) modalIcon.className = 'fa-regular fa-heart text-xl text-gray-700';
    }
}

function toggleHelpful(btn) {
    btn.classList.toggle('text-black');
    btn.classList.toggle('font-bold');
    const icon = btn.querySelector('i');
    const countSpan = btn.querySelector('.helpful-count');
    if (icon && countSpan) {
        let count = parseInt(countSpan.textContent) || 0;
        if (icon.classList.contains('fa-regular')) {
            icon.className = 'fa-solid fa-thumbs-up';
            countSpan.textContent = count + 1;
        } else {
            icon.className = 'fa-regular fa-thumbs-up';
            countSpan.textContent = Math.max(0, count - 1);
        }
    }
}

// ==========================================
// 3. 買家評價動態載入與星星渲染系統 (reviews_xxx.json)
// ==========================================
let allProductReviews = [];
let currentReviewFilter = 'all';
let visibleReviewLimit = 25;

function renderStarIcons(rating) {
    const score = Math.max(0, Math.min(5, Math.round(Number(rating) || 0)));
    let starsHtml = '';
    for (let i = 1; i <= 5; i++) {
        if (i <= score) {
            starsHtml += '<i class="fa-solid fa-star text-amber-400"></i>';
        } else {
            starsHtml += '<i class="fa-regular fa-star text-gray-300"></i>';
        }
    }
    return starsHtml;
}

// 支援小數點與半星的平均星等圖示渲染（0.25 ~ 0.74 顯示半星，>= 0.75 進位滿星）
function renderAverageStars(avgScore) {
    const score = Math.max(0, Math.min(5, Number(avgScore) || 0));
    const fullStars = Math.floor(score);
    const decimal = score - fullStars;
    const hasHalf = decimal >= 0.25 && decimal < 0.75;
    const extraFull = decimal >= 0.75 ? 1 : 0;

    let starsHtml = '';
    for (let i = 1; i <= 5; i++) {
        if (i <= fullStars + extraFull) {
            starsHtml += '<i class="fa-solid fa-star text-amber-400"></i>';
        } else if (i === fullStars + 1 && hasHalf) {
            starsHtml += '<i class="fa-solid fa-star-half-stroke text-amber-400"></i>';
        } else {
            starsHtml += '<i class="fa-regular fa-star text-gray-300"></i>';
        }
    }
    return starsHtml;
}

function formatReviewDate(dateStr) {
    if (!dateStr) return '';
    const parts = dateStr.split('-');
    if (parts.length === 3) {
        return `${parts[0]}年${parseInt(parts[1])}月${parseInt(parts[2])}日`;
    }
    return dateStr;
}

function openLightbox(imgSrc) {
    const lb = document.getElementById('review-lightbox');
    const lbImg = document.getElementById('lightbox-img');
    if (lb && lbImg) {
        lbImg.src = imgSrc;
        lb.classList.remove('hidden');
    }
}

function closeLightbox() {
    const lb = document.getElementById('review-lightbox');
    if (lb) lb.classList.add('hidden');
}

async function initProductReviews() {
    const previewContainer = document.getElementById('preview-reviews-container');
    if (!previewContainer) return;

    const match = window.location.pathname.match(/product_details_(\d+)\.html/);
    const productId = match ? match[1] : '101';
    const reviewFile = `reviews_${productId}.json`;

    try {
        const res = await fetch(reviewFile);
        if (!res.ok) throw new Error(`無法讀取 ${reviewFile}`);
        const rawReviews = await res.json();

        allProductReviews = rawReviews.sort((a, b) => new Date(b.date) - new Date(a.date));

        updateReviewStatistics(allProductReviews);
        renderPreviewReviews(allProductReviews);
        renderModalReviews();
    } catch (err) {
        console.error('載入評論資料失敗:', err);
        previewContainer.innerHTML = `<div class="text-xs text-red-500 py-2">無法載入評論檔案 ${reviewFile} (請確認檔案存在並透過本機伺服器或 Vercel 檢視)</div>`;
    }
}

function updateReviewStatistics(reviews) {
    if (!reviews || reviews.length === 0) return;
    const total = reviews.length;
    const sumRating = reviews.reduce((acc, r) => acc + (Number(r.rating) || 5), 0);
    const avgNum = sumRating / total;
    const avg = avgNum.toFixed(2);

    ['top-avg-rating', 'section-avg-rating', 'modal-avg-rating'].forEach(id => {
        const el = document.getElementById(id);
        if (el) el.textContent = avg;
    });

    const avgStarsHtml = renderAverageStars(avgNum);
    ['section-avg-stars', 'modal-avg-stars'].forEach(id => {
        const el = document.getElementById(id);
        if (el) el.innerHTML = avgStarsHtml;
    });

    ['top-review-count', 'section-review-count', 'modal-review-count'].forEach(id => {
        const el = document.getElementById(id);
        if (el) el.textContent = `(${total})`;
    });

    let smallCount = 0, trueCount = 0, largeCount = 0;
    reviews.forEach(r => {
        if (r.fit === '偏小') smallCount++;
        else if (r.fit === '偏大') largeCount++;
        else trueCount++;
    });

    const smallPct = Math.round((smallCount / total) * 100);
    const largePct = Math.round((largeCount / total) * 100);
    const truePct = 100 - smallPct - largePct;

    const setFit = (barId, pctId, val) => {
        const b = document.getElementById(barId);
        const p = document.getElementById(pctId);
        if (b) b.style.width = `${val}%`;
        if (p) p.textContent = `${val}%`;
    };
    setFit('fit-small-bar', 'fit-small-pct', smallPct);
    setFit('fit-true-bar', 'fit-true-pct', truePct);
    setFit('fit-large-bar', 'fit-large-pct', largePct);

    const countByStar = (star) => reviews.filter(r => r.rating === star).length;
    const imgCount = reviews.filter(r => Array.isArray(r.images) && r.images.length > 0).length;

    const imgBtnSpan = document.getElementById('filter-img-count');
    if (imgBtnSpan) imgBtnSpan.textContent = `有圖 (${imgCount})`;

    const filterBtns = document.querySelectorAll('#review-filter-bar .review-filter-btn');
    filterBtns.forEach(btn => {
        const oc = btn.getAttribute('onclick') || '';
        if (oc.includes("'all'")) btn.textContent = `全部 (${total})`;
        if (oc.includes("'5'")) btn.textContent = `5★ (${countByStar(5)})`;
        if (oc.includes("'4'")) btn.textContent = `4★ (${countByStar(4)})`;
        if (oc.includes("'3'")) btn.textContent = `3★ (${countByStar(3)})`;
        if (oc.includes("'2'")) btn.textContent = `2★ (${countByStar(2)})`;
        if (oc.includes("'1'")) btn.textContent = `1★ (${countByStar(1)})`;
    });
}

function renderPreviewReviews(reviews) {
    const container = document.getElementById('preview-reviews-container');
    if (!container) return;

    const meaningfulReviews = reviews
        .filter(r => r.comment && r.comment !== '顧客僅提交了星級評分' && r.comment !== '未提供書面評論')
        .sort((a, b) => (b.helpful || 0) - (a.helpful || 0));

    const featured = (meaningfulReviews.length >= 2 ? meaningfulReviews : reviews).slice(0, 2);

    container.innerHTML = featured.map((rev, idx) => `
        <div class="text-xs space-y-1 ${idx > 0 ? 'pt-2.5 border-t border-gray-50' : ''}">
            <div class="flex items-center justify-between">
                <div class="flex items-center space-x-1.5">
                    <span class="font-bold text-textDark">${rev.user}</span>
                    <div class="flex space-x-0.5 text-[10px]">
                        ${renderStarIcons(rev.rating)}
                    </div>
                </div>
                <span class="text-[10px] text-textLight">顏色: ${rev.color} / 尺寸: ${rev.size}</span>
            </div>
            <p class="text-textDark leading-relaxed line-clamp-2">${rev.comment}</p>
            <div class="flex items-center justify-between text-[10px] text-textMuted pt-0.5">
                <span>${formatReviewDate(rev.date)}</span>
                <button onclick="toggleHelpful(this)" class="flex items-center space-x-1 hover:text-black">
                    <i class="fa-regular fa-thumbs-up"></i>
                    <span>有幫助 (<span class="helpful-count">${rev.helpful}</span>)</span>
                </button>
            </div>
        </div>
    `).join('');
}

function filterReviews(filterType, btnEl) {
    currentReviewFilter = filterType;
    visibleReviewLimit = 25;

    document.querySelectorAll('#review-filter-bar .review-filter-btn').forEach(btn => {
        btn.classList.remove('bg-black', 'text-white');
        btn.classList.add('bg-gray-100', 'text-textDark');
    });
    if (btnEl) {
        btnEl.classList.add('bg-black', 'text-white');
        btnEl.classList.remove('bg-gray-100', 'text-textDark');
    }

    renderModalReviews();
    const listEl = document.getElementById('modal-reviews-list');
    if (listEl) listEl.scrollTop = 0;
}

function loadMoreModalReviews() {
    visibleReviewLimit += 30;
    renderModalReviews();
}

function renderModalReviews() {
    const listContainer = document.getElementById('modal-reviews-list');
    if (!listContainer) return;

    let filtered = allProductReviews;
    if (currentReviewFilter === 'with_images') {
        filtered = allProductReviews.filter(r => Array.isArray(r.images) && r.images.length > 0);
    } else if (['1', '2', '3', '4', '5'].includes(currentReviewFilter)) {
        const targetStar = parseInt(currentReviewFilter);
        filtered = allProductReviews.filter(r => r.rating === targetStar);
    }

    if (filtered.length === 0) {
        listContainer.innerHTML = `<div class="text-center text-xs text-textMuted py-12">目前此篩選條件下尚無評論</div>`;
        return;
    }

    const slice = filtered.slice(0, visibleReviewLimit);
    let html = slice.map(rev => {
        const hasImages = Array.isArray(rev.images) && rev.images.length > 0;
        const imagesHtml = hasImages ? `
            <div class="flex space-x-2 overflow-x-auto no-scrollbar pt-1">
                ${rev.images.map(imgUrl => `
                    <div onclick="openLightbox('${imgUrl}')" class="w-24 h-24 rounded-lg overflow-hidden border border-gray-100 bg-gray-50 flex-shrink-0 cursor-pointer">
                        <img src="${imgUrl}" alt="買家實穿照" class="w-full h-full object-cover hover:scale-105 transition">
                    </div>
                `).join('')}
            </div>
        ` : '';

        return `
            <div class="space-y-2 border-b border-gray-100 pb-4">
                <div class="flex items-center justify-between text-xs">
                    <div class="flex items-center space-x-2">
                        <span class="font-bold text-textDark">${rev.user}</span>
                        <div class="flex space-x-0.5 text-[10px]">
                            ${renderStarIcons(rev.rating)}
                        </div>
                    </div>
                    <span class="text-textLight text-[11px]">${formatReviewDate(rev.date)}</span>
                </div>
                
                <div class="text-[11px] text-textMuted flex flex-wrap items-center gap-x-2 gap-y-0.5">
                    <span>顏色: ${rev.color}</span>
                    <span>|</span>
                    <span>尺寸: ${rev.size}</span>
                    <span>|</span>
                    <span>合體度: ${rev.fit}</span>
                </div>

                ${rev.body ? `<div class="text-[10px] text-textLight bg-gray-50 px-2 py-1 rounded inline-block">${rev.body}</div>` : ''}

                <p class="text-xs text-textDark leading-relaxed">${rev.comment}</p>
                
                ${imagesHtml}

                <div class="flex items-center justify-between text-[11px] text-textMuted pt-1">
                    <span class="bg-gray-100 text-textMuted text-[10px] px-1.5 py-0.5 rounded">已翻譯</span>
                    <button onclick="toggleHelpful(this)" class="flex items-center space-x-1 hover:text-black">
                        <i class="fa-regular fa-thumbs-up"></i>
                        <span>有幫助 (<span class="helpful-count">${rev.helpful}</span>)</span>
                    </button>
                </div>
            </div>
        `;
    }).join('');

    if (filtered.length > visibleReviewLimit) {
        html += `
            <div class="pt-2 pb-4 text-center">
                <button onclick="loadMoreModalReviews()" class="bg-gray-100 hover:bg-gray-200 text-textDark text-xs font-bold px-5 py-2.5 rounded-full transition">
                    載入更多評論 (還有 ${filtered.length - visibleReviewLimit} 則)
                </button>
            </div>
        `;
    }

    listContainer.innerHTML = html;
}

// ==========================================
// 4. 其他頁面共用功能 & 加入購物車
// ==========================================
function toggleHeaderHeart() {
    const icon = document.getElementById('header-heart-icon');
    if (!icon) return;
    if (icon.classList.contains('fa-regular')) {
        icon.className = 'fa-solid fa-heart text-xl text-rose-500';
        showToast('已加入我的收藏', 'fa-heart', 'text-rose-500');
    } else {
        icon.className = 'fa-regular fa-heart text-xl text-gray-800';
        showToast('已取消收藏', 'fa-heart-crack', 'text-gray-400');
    }
}

function toggleCardHeart(event, btn) {
    event.stopPropagation();
    const icon = btn.querySelector('i');
    if (!icon) return;
    if (icon.classList.contains('fa-regular')) {
        icon.className = 'fa-solid fa-heart text-xs text-[#e06d75] animate-bounce';
        setTimeout(() => icon.classList.remove('animate-bounce'), 500);
    } else {
        icon.className = 'fa-regular fa-heart text-xs text-gray-600';
    }
}

function selectCategory(selectedBtn) {
    document.querySelectorAll('.category-tab').forEach(btn => {
        btn.classList.remove('active', 'text-white', 'font-bold');
        btn.classList.add('text-rose-100');
    });
    selectedBtn.classList.add('active', 'text-white');
    selectedBtn.classList.remove('text-rose-100');
}

function selectFeedTab(selectedBtn) {
    document.querySelectorAll('.feed-tab').forEach(btn => {
        btn.classList.remove('active', 'bg-black', 'text-white');
        btn.classList.add('bg-white', 'text-textMuted');
    });
    selectedBtn.classList.add('active', 'bg-black', 'text-white');
    selectedBtn.classList.remove('bg-white', 'text-textMuted');
}

function setActiveNav(selectedBtn) {
    document.querySelectorAll('.nav-item').forEach(btn => {
        btn.classList.remove('text-[#e06d75]');
        btn.classList.add('text-textMuted');
        const span = btn.querySelector('span:last-child');
        if (span) span.classList.replace('font-bold', 'font-medium');
    });
    selectedBtn.classList.add('text-[#e06d75]');
    selectedBtn.classList.remove('text-textMuted');
    const activeSpan = selectedBtn.querySelector('span:last-child');
    if (activeSpan) activeSpan.classList.replace('font-medium', 'font-bold');
}

let isGridView = true;

function handleInputChange() {
    const searchInput = document.getElementById('search-input');
    const clearBtn = document.getElementById('clear-input-btn');
    if (!searchInput || !clearBtn) return;
    if (searchInput.value.trim().length > 0) {
        clearBtn.style.opacity = '1';
        clearBtn.style.pointerEvents = 'auto';
    } else {
        clearBtn.style.opacity = '0';
        clearBtn.style.pointerEvents = 'none';
    }
}

function clearInput() {
    const searchInput = document.getElementById('search-input');
    if (!searchInput) return;
    searchInput.value = '';
    searchInput.focus();
    handleInputChange();
    showToast('已清除搜尋內容', 'fa-circle-xmark', 'text-amber-400');
}

function handleKeyPress(event) {
    const searchInput = document.getElementById('search-input');
    if (event.key === 'Enter' && searchInput) {
        const query = searchInput.value.trim();
        if (query) showToast(`正在搜尋：「${query}」`, 'fa-magnifying-glass', 'text-blue-400');
    }
}

function toggleLayout() {
    const productContainer = document.getElementById('product-container');
    const layoutIcon = document.getElementById('layout-icon');
    if (!productContainer || !layoutIcon) return;
    isGridView = !isGridView;
    if (isGridView) {
        productContainer.className = 'grid grid-cols-2 gap-2';
        layoutIcon.className = 'fa-solid fa-border-all text-lg';
        showToast('已切換為雙欄視圖', 'fa-border-all', 'text-purple-400');
    } else {
        productContainer.className = 'grid grid-cols-1 gap-3';
        layoutIcon.className = 'fa-solid fa-list text-lg';
        showToast('已切換為單欄大圖視圖', 'fa-list', 'text-purple-400');
    }
}

function addToCart(productName) {
    const colorEl = document.getElementById('selected-color-text');
    const sizeEl = document.getElementById('selected-size-text');

    if (colorEl && sizeEl) {
        const match = window.location.pathname.match(/product_details_(\d+)\.html/);
        const productId = match ? match[1] : '101';

        const selectedColor = colorEl.textContent.trim();
        const selectedSize = sizeEl.textContent.trim();
        const variantStr = `${selectedColor} / ${selectedSize}`;

        const titleTextEl = document.getElementById('product-title-text');
        const titleEl = titleTextEl || document.getElementById('product-title') || document.querySelector('h1');
        const productTitle = titleEl ? titleEl.textContent.trim() : (productName || 'SHEIN 精選連帽外套');

        const priceEl = document.getElementById('product-price');
        const productPrice = priceEl ? parseInt(priceEl.textContent.replace(/[^\d]/g, ''), 10) : 486;

        const origPriceEl = document.getElementById('product-original-price');
        const productOrigPrice = origPriceEl ? parseInt(origPriceEl.textContent.replace(/[^\d]/g, ''), 10) : Math.round(productPrice * 1.4);

        const storeEl = document.getElementById('product-store-name');
        const storeName = storeEl ? storeEl.textContent.trim() : 'Manfinity EMRG';
        const storeId = `store-${storeName.toLowerCase().replace(/\s+/g, '-')}`;

        const firstCarouselImg = document.querySelector('#image-carousel img') || document.getElementById('main-product-img');
        const productImg = firstCarouselImg ? firstCarouselImg.getAttribute('src') : 'img/coat/coat01/101-gray01.webp';

        cartData = loadCartData();

        const existingStoreIndex = cartData.findIndex(s => s.storeId === storeId);
        let targetStore;
        if (existingStoreIndex !== -1) {
            targetStore = cartData.splice(existingStoreIndex, 1)[0];
            cartData.unshift(targetStore);
        } else {
            targetStore = {
                storeId: storeId,
                storeName: storeName,
                items: []
            };
            cartData.unshift(targetStore);
        }

        const existingItemIndex = targetStore.items.findIndex(
            i => String(i.productId) === String(productId) && i.variant === variantStr
        );

        if (existingItemIndex !== -1) {
            const existingItem = targetStore.items.splice(existingItemIndex, 1)[0];
            existingItem.quantity += 1;
            existingItem.selected = true;
            targetStore.items.unshift(existingItem);
        } else {
            targetStore.items.unshift({
                id: Date.now(),
                productId: productId,
                title: productTitle,
                variant: variantStr,
                variantColor: VARIANT_COLOR_HEX[selectedColor] || '#9ca3af',
                price: productPrice,
                originalPrice: productOrigPrice,
                quantity: 1,
                image: productImg,
                selected: true
            });
        }

        saveCartData(cartData);
        showToast('成功加入購物車', 'fa-cart-shopping', 'text-white');
        return;
    }

    const floatingBtn = document.getElementById('floating-cart-btn');
    if (floatingBtn) {
        floatingBtn.classList.add('scale-110');
        setTimeout(() => floatingBtn.classList.remove('scale-110'), 200);
    }
    showToast('已成功加入購物車！', 'fa-cart-plus', 'text-emerald-400');
}

// 搜尋結果頁商品卡片點擊右下角購物車圖示：直接讀取 products.json 加入 old_cart
async function quickAddToCart(event, productId) {
    if (event) {
        event.stopPropagation();
        event.preventDefault();
    }

    const pId = String(productId || '').trim();
    if (!pId) {
        showToast('找不到商品編號', 'fa-circle-exclamation', 'text-amber-400');
        return;
    }

    try {
        const res = await fetch('products.json');
        if (!res.ok) throw new Error('無法讀取 products.json');
        const allProducts = await res.json();
        const product = allProducts[pId];

        if (!product) {
            showToast(`商品 ${pId} 資料尚未建置`, 'fa-circle-info', 'text-amber-400');
            return;
        }

        const colors = Array.isArray(product.colors) ? product.colors : [];
        const defaultColorObj = colors.find(c => c.name === product.defaultColor) || colors[0] || null;
        const selectedColor = defaultColorObj ? defaultColorObj.name : '預設款';
        const productImg = (defaultColorObj && ((defaultColorObj.images && defaultColorObj.images[0]) || defaultColorObj.swatch))
            || product.image
            || 'img/coat/coat01/101-gray01.webp';

        const sizes = Array.isArray(product.sizes) ? product.sizes : [];
        const selectedSize = sizes.includes(product.defaultSize) ? product.defaultSize : (sizes[0] || 'F');
        const variantStr = `${selectedColor} / ${selectedSize}`;

        const productPrice = Number(product.price) || 0;
        const productOrigPrice = Number(product.originalPrice) || Math.round(productPrice * 1.4);
        const storeName = (product.storeName && String(product.storeName).trim()) || 'SHEIN 精選店鋪';
        const storeId = `store-${storeName.toLowerCase().replace(/\s+/g, '-')}`;

        cartData = loadCartData();

        const existingStoreIndex = cartData.findIndex(s => s.storeId === storeId);
        let targetStore;
        if (existingStoreIndex !== -1) {
            targetStore = cartData.splice(existingStoreIndex, 1)[0];
            cartData.unshift(targetStore);
        } else {
            targetStore = {
                storeId: storeId,
                storeName: storeName,
                items: []
            };
            cartData.unshift(targetStore);
        }

        const existingItemIndex = targetStore.items.findIndex(
            i => String(i.productId) === pId && i.variant === variantStr
        );

        if (existingItemIndex !== -1) {
            const existingItem = targetStore.items.splice(existingItemIndex, 1)[0];
            existingItem.quantity = (Number(existingItem.quantity) || 1) + 1;
            existingItem.selected = true;
            targetStore.items.unshift(existingItem);
        } else {
            targetStore.items.unshift({
                id: Date.now(),
                productId: pId,
                title: product.title || 'SHEIN 精選商品',
                variant: variantStr,
                variantColor: VARIANT_COLOR_HEX[selectedColor] || '#9ca3af',
                price: productPrice,
                originalPrice: productOrigPrice,
                quantity: 1,
                image: productImg,
                selected: true
            });
        }

        saveCartData(cartData);

        const floatingBtn = document.getElementById('floating-cart-btn');
        if (floatingBtn) {
            floatingBtn.classList.add('scale-110');
            setTimeout(() => floatingBtn.classList.remove('scale-110'), 200);
        }

        showToast('成功加入購物車', 'fa-cart-shopping', 'text-white');
    } catch (err) {
        console.error('快速加入購物車失敗:', err);
        showToast('加入購物車失敗，請稍後再試', 'fa-circle-exclamation', 'text-amber-400');
    }
}

function filterCategory(categoryName) {
    const searchInput = document.getElementById('search-input');
    if (searchInput) {
        searchInput.value = `灰色外套 ${categoryName}`;
        handleInputChange();
    }
    showToast(`已篩選分類：「${categoryName}」`, 'fa-filter', 'text-indigo-400');
}

function toggleChip(buttonElement, filterName) {
    buttonElement.classList.toggle('active');
    const isActive = buttonElement.classList.contains('active');
    showToast(isActive ? `已套用「${filterName}」篩選` : `已取消「${filterName}」篩選`, isActive ? 'fa-check' : 'fa-xmark', isActive ? 'text-emerald-400' : 'text-gray-400');
}

function switchSort(sortType) {
    const recommendBtn = document.getElementById('sort-recommend');
    const popularBtn = document.getElementById('sort-popular');
    const priceBtn = document.getElementById('sort-price');
    if (!recommendBtn || !popularBtn || !priceBtn) return;

    recommendBtn.className = 'text-gray-600 hover:text-black flex items-center';
    popularBtn.className = 'text-gray-600 hover:text-black';
    priceBtn.className = 'text-gray-600 hover:text-black flex items-center';

    if (sortType === 'recommend') {
        recommendBtn.className = 'font-bold text-textDark flex items-center space-x-0.5';
        showToast('已按「推薦」排序', 'fa-arrow-down-short-wide');
    } else if (sortType === 'popular') {
        popularBtn.className = 'font-bold text-textDark';
        showToast('已按「最受歡迎」排序', 'fa-fire', 'text-amber-500');
    } else if (sortType === 'price') {
        priceBtn.className = 'font-bold text-textDark flex items-center';
        showToast('已按「價格」排序', 'fa-arrow-down-up-across-line');
    }
}

function triggerCamera() { showToast('開啟以圖搜圖相機...', 'fa-camera', 'text-rose-400'); }
function goBack() { showToast('返回搜尋頁面', 'fa-chevron-left'); }
function openCart() { window.location.href = 'cart.html'; }
function toggleFilterDrawer() { showToast('開啟高級篩選面板', 'fa-sliders', 'text-purple-400'); }

let toastTimeout;
function showToast(message, iconClass = 'fa-cart-shopping', iconColorClass = 'text-white') {
    let toast = document.getElementById('toast');

    if (!toast) {
        toast = document.createElement('div');
        toast.id = 'toast';
        toast.innerHTML = `
            <i id="toast-icon"></i>
            <span id="toast-msg"></span>
        `;
        document.body.appendChild(toast);
    }

    toast.className = 'fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-[9999] bg-black/80 backdrop-blur-md text-white px-5 py-3.5 rounded-xl shadow-xl flex flex-col items-center justify-center space-y-2 transition-all duration-200 min-w-[140px] opacity-100 scale-100 pointer-events-none';

    const toastMsg = document.getElementById('toast-msg');
    const toastIcon = document.getElementById('toast-icon');
    if (toastMsg) {
        toastMsg.textContent = message;
        toastMsg.className = 'text-xs font-medium tracking-wide whitespace-nowrap text-white';
    }
    if (toastIcon) {
        toastIcon.className = `fa-solid ${iconClass} text-xl ${iconColorClass}`;
    }

    clearTimeout(toastTimeout);
    toastTimeout = setTimeout(() => {
        toast.classList.remove('opacity-100', 'scale-100');
        toast.classList.add('opacity-0', 'scale-95');
    }, 2000);
}

// ==========================================
// 5. 統一初始化入口與跨頁同步
// ==========================================
window.addEventListener('DOMContentLoaded', () => {
    cartData = loadCartData();
    renderCart();
    renderCheckoutPage();
    handleInputChange();
    initProductDetailPage();
    initProductReviews();
    initSizeGuideData();
});

window.addEventListener('pageshow', () => {
    cartData = loadCartData();
    renderCart();
    renderCheckoutPage();
});

// ==========================================
// 6. 尺寸指南彈窗與 cm/in 單位即時換算系統 (動態讀取 size_xxx.json)
// ==========================================
let currentSizeUnit = 'cm';
let currentSizeTab = 'product';
let currentBuyerFitTab = 'standard';

let productSizeData = { headers: [], rows: [] };
let bodySizeData = { headers: [], rows: [] };
let buyerFitDataMap = { small: [], standard: [], large: [] };

async function initSizeGuideData() {
    if (!document.getElementById('size-guide-modal')) return;

    const match = window.location.pathname.match(/product_details_(\d+)\.html/);
    const productId = match ? match[1] : '101';

    try {
        const res = await fetch(`size_${productId}.json`);
        if (!res.ok) throw new Error(`無法讀取 size_${productId}.json`);
        const config = await res.json();

        if (config.productSize) productSizeData = config.productSize;
        const bodyTabBtn = document.getElementById('size-tab-body');
        if (config.bodySize && config.bodySize.rows && config.bodySize.rows.length > 0) {
            bodySizeData = config.bodySize;
            if (bodyTabBtn) bodyTabBtn.classList.remove('hidden');
        } else {
            bodySizeData = { headers: [], rows: [] };
            if (bodyTabBtn) bodyTabBtn.classList.add('hidden');
            currentSizeTab = 'product';
        }
        if (config.buyerFit) buyerFitDataMap = config.buyerFit;

        if (config.measureDiagram) {
            const diagramImg = document.querySelector('#measure-help-content img');
            if (diagramImg) diagramImg.src = config.measureDiagram;
        }

        if (config.fitScale) {
            const fitBar = document.getElementById('fit-scale-indicator');
            const stretchBar = document.getElementById('stretch-scale-indicator');
            if (fitBar && config.fitScale.fitPosition) fitBar.style.left = config.fitScale.fitPosition;
            if (stretchBar && config.fitScale.stretchPosition) stretchBar.style.left = config.fitScale.stretchPosition;
        }

        if (config.fitSummary) {
            const smallBtn = document.getElementById('fit-tab-small');
            const stdBtn = document.getElementById('fit-tab-standard');
            const largeBtn = document.getElementById('fit-tab-large');
            if (smallBtn && config.fitSummary.smallPct !== undefined) smallBtn.textContent = `偏小 : ${config.fitSummary.smallPct}%`;
            if (stdBtn && config.fitSummary.standardPct !== undefined) stdBtn.textContent = `尺寸標準 : ${config.fitSummary.standardPct}%`;
            if (largeBtn && config.fitSummary.largePct !== undefined) largeBtn.textContent = `偏大 : ${config.fitSummary.largePct}%`;
        }

        renderSizeGuideTable();
        renderBuyerFitTable();
    } catch (err) {
        console.error('載入尺寸設定檔失敗:', err);
    }
}

function formatDimensionValue(cmVal) {
    if (typeof cmVal === 'string' && cmVal.includes('-')) {
        if (currentSizeUnit === 'cm') return cmVal;
        return cmVal
            .split('-')
            .map(v => (parseFloat(v) / 2.54).toFixed(1))
            .join('-');
    }

    const num = Number(cmVal);
    if (isNaN(num)) return cmVal;

    if (currentSizeUnit === 'cm') {
        return Number.isInteger(num) ? num : num.toFixed(1);
    }
    return (num / 2.54).toFixed(1);
}

function renderSizeGuideTable() {
    const thead = document.getElementById('size-guide-thead');
    const tbody = document.getElementById('size-guide-tbody');
    if (!thead || !tbody) return;

    const dataset = currentSizeTab === 'product' ? productSizeData : bodySizeData;
    if (!dataset || !dataset.headers || dataset.headers.length === 0) {
        thead.innerHTML = '';
        tbody.innerHTML = '<tr><td class="py-6 text-center text-xs text-textMuted">暫無測量數據</td></tr>';
        return;
    }

    thead.innerHTML = `
        <tr>
            ${dataset.headers.map((h, i) => `
                <th class="py-2.5 px-2 whitespace-nowrap ${i === 0 ? 'sticky left-0 bg-gray-50 z-10' : ''}">${h}</th>
            `).join('')}
        </tr>
    `;

    tbody.innerHTML = dataset.rows.map((row, idx) => {
        const isEven = idx % 2 === 1;
        const rowBg = isEven ? 'bg-gray-50/70' : 'bg-white';

        return `
            <tr class="${rowBg} text-textDark">
                <td class="py-3 px-2 whitespace-nowrap sticky left-0 ${isEven ? 'bg-[#f9fafb]' : 'bg-white'} z-10 font-bold">${row.size}</td>
                ${row.values.map(val => `<td class="py-3 px-2 whitespace-nowrap">${formatDimensionValue(val)}</td>`).join('')}
            </tr>
        `;
    }).join('');
}

function switchSizeUnit(unit) {
    currentSizeUnit = unit;
    const cmBtn = document.getElementById('unit-btn-cm');
    const inBtn = document.getElementById('unit-btn-in');
    if (cmBtn && inBtn) {
        if (unit === 'cm') {
            cmBtn.className = 'px-2.5 py-0.5 rounded-full bg-black text-white transition cursor-pointer';
            inBtn.className = 'px-2.5 py-0.5 rounded-full text-textMuted hover:text-black transition cursor-pointer';
        } else {
            inBtn.className = 'px-2.5 py-0.5 rounded-full bg-black text-white transition cursor-pointer';
            cmBtn.className = 'px-2.5 py-0.5 rounded-full text-textMuted hover:text-black transition cursor-pointer';
        }
    }
    renderSizeGuideTable();
    renderBuyerFitTable();
}

function switchSizeTab(tab) {
    currentSizeTab = tab;
    const prodTab = document.getElementById('size-tab-product');
    const bodyTab = document.getElementById('size-tab-body');
    if (prodTab && bodyTab) {
        if (tab === 'product') {
            prodTab.className = 'pb-2 font-bold text-textDark border-b-2 border-black text-xs cursor-pointer';
            bodyTab.className = 'pb-2 font-medium text-textMuted border-b-2 border-transparent hover:text-textDark text-xs cursor-pointer';
        } else {
            bodyTab.className = 'pb-2 font-bold text-textDark border-b-2 border-black text-xs cursor-pointer';
            prodTab.className = 'pb-2 font-medium text-textMuted border-b-2 border-transparent hover:text-textDark text-xs cursor-pointer';
        }
    }
    renderSizeGuideTable();
}

function toggleMeasureHelp() {
    const content = document.getElementById('measure-help-content');
    const icon = document.getElementById('measure-help-icon');
    if (!content) return;
    content.classList.toggle('hidden');
    if (icon) {
        icon.classList.toggle('rotate-180');
    }
}

function openSizeGuideModal() {
    const backdrop = document.getElementById('size-guide-backdrop');
    const sheet = document.getElementById('size-guide-modal');
    if (!backdrop || !sheet) return;

    renderSizeGuideTable();
    renderBuyerFitTable();
    backdrop.classList.remove('hidden');
    sheet.classList.remove('pointer-events-none');
    setTimeout(() => {
        backdrop.classList.remove('opacity-0');
        sheet.classList.remove('translate-y-full');
    }, 10);
    document.body.style.overflow = 'hidden';
}

function closeSizeGuideModal() {
    const backdrop = document.getElementById('size-guide-backdrop');
    const sheet = document.getElementById('size-guide-modal');
    if (!backdrop || !sheet) return;

    sheet.classList.add('translate-y-full', 'pointer-events-none');
    backdrop.classList.add('opacity-0');
    setTimeout(() => {
        backdrop.classList.add('hidden');
        document.body.style.overflow = '';
    }, 300);
}

function switchBuyerFitTab(tabKey) {
    currentBuyerFitTab = tabKey;
    const tabs = ['small', 'standard', 'large'];
    tabs.forEach(key => {
        const btn = document.getElementById(`fit-tab-${key}`);
        if (!btn) return;
        if (key === tabKey) {
            btn.className = 'pb-1 font-bold text-textDark border-b-2 border-black transition cursor-pointer';
        } else {
            btn.className = 'pb-1 text-textMuted hover:text-textDark border-b-2 border-transparent transition cursor-pointer';
        }
    });
    renderBuyerFitTable();
}

function renderBuyerFitTable() {
    const tbody = document.getElementById('buyer-fit-tbody');
    if (!tbody) return;

    const unitLabel = document.getElementById('buyer-unit-label');
    if (unitLabel) {
        unitLabel.textContent = currentSizeUnit === 'cm' ? '(cm/kg)' : '(inch/kg)';
    }

    const formatCell = (val) => {
        if (val === null || val === undefined) return '-';
        return formatDimensionValue(val);
    };

    const rows = buyerFitDataMap[currentBuyerFitTab] || buyerFitDataMap.standard || [];

    tbody.innerHTML = rows.map((row, idx) => {
        const isEven = idx % 2 === 1;
        const rowBg = isEven ? 'bg-gray-50/70' : 'bg-white';
        const heightText = currentSizeUnit === 'cm'
            ? row.height
            : (row.height / 2.54).toFixed(1);

        return `
            <tr class="${rowBg} text-textDark">
                <td class="py-3 px-1.5 whitespace-nowrap">
                    <span class="inline-flex items-center justify-center space-x-1.5 font-bold">
                        <span class="w-4 h-4 rounded-full bg-gray-200 text-gray-400 inline-flex items-center justify-center text-[9px] flex-shrink-0">
                            <i class="fa-solid fa-user"></i>
                        </span>
                        <span>${heightText}/${row.weight}</span>
                    </span>
                </td>
                <td class="py-3 px-1.5 font-medium">${row.size}</td>
                <td class="py-3 px-1.5">${formatCell(row.bust)}</td>
                <td class="py-3 px-1.5">${formatCell(row.waist)}</td>
                <td class="py-3 px-1.5">${formatCell(row.hips)}</td>
            </tr>
        `;
    }).join('');
}

// ==========================================
// 7. 搜尋結果頁商品詳情跳轉防呆
// ==========================================
async function openProductDetail(targetUrl) {
    try {
        const res = await fetch(targetUrl, { method: 'HEAD' });
        if (res.ok) {
            window.location.href = targetUrl;
            return;
        }
    } catch (e) {}
    showToast(`此商品詳情頁建置中 (${targetUrl})`, 'fa-circle-info', 'text-amber-400');
}

// ==========================================
// 8. 結帳確認購物車頁面邏輯 (checkout.html)
// ==========================================
function renderCheckoutPage() {
    const container = document.getElementById('checkout-items-container');
    if (!container) return;

    cartData = loadCartData();
    const selectedItems = getAllItems().filter(item => item.selected);

    if (selectedItems.length === 0) {
        container.innerHTML = `
            <div class="py-20 text-center space-y-3">
                <i class="fa-solid fa-bag-shopping text-3xl text-gray-300"></i>
                <p class="text-xs text-textMuted">目前沒有已勾選的結帳商品</p>
                <button type="button" onclick="continueShopping()" class="inline-block mt-2 px-5 py-2 rounded border border-gray-300 text-xs font-bold text-textDark hover:bg-gray-50">
                    返回購物車選擇商品
                </button>
            </div>
        `;
        updateCheckoutTotals([]);
        return;
    }

    container.innerHTML = selectedItems.map(item => {
        const parts = (item.variant || '').split('/').map(s => s.trim());
        const colorSpec = parts[0] || item.variant || '';
        const sizeSpec = parts[1] || '';
        const itemSubtotal = (Number(item.price) || 0) * (Number(item.quantity) || 1);

        return `
            <div class="py-4 flex items-start space-x-3.5 bg-white">
                <div class="w-20 h-24 flex-shrink-0 bg-gray-100 rounded-sm overflow-hidden">
                    <img src="${item.image}" alt="${item.title}" class="w-full h-full object-cover">
                </div>

                <div class="flex-1 min-w-0 flex flex-col justify-between min-h-[6rem]">
                    <div class="flex items-start justify-between gap-2">
                        <h3 class="text-xs text-textDark font-normal leading-snug line-clamp-2">${item.title}</h3>
                        <button type="button" onclick="removeCheckoutItem(${item.id})" class="text-gray-400 hover:text-textDark transition px-1 -mt-0.5 flex-shrink-0" title="移除此商品">
                            <i class="fa-solid fa-xmark text-sm"></i>
                        </button>
                    </div>

                    <div class="my-1.5">
                        <div class="relative inline-block w-24">
                            <select onchange="updateCheckoutQuantity(${item.id}, this.value)" class="w-full appearance-none bg-gray-100 text-xs font-medium text-textDark text-center pl-3 pr-6 py-1 rounded border-none focus:outline-none cursor-pointer">
                                ${[1,2,3,4,5,6,7,8,9,10].map(qty => `<option value="${qty}" ${Number(item.quantity) === qty ? 'selected' : ''}>${qty}</option>`).join('')}
                            </select>
                            <i class="fa-solid fa-sort text-[10px] text-gray-500 absolute right-2.5 top-1/2 -translate-y-1/2 pointer-events-none"></i>
                        </div>
                    </div>

                    <div class="flex items-baseline justify-between text-xs pt-0.5">
                        <div class="flex items-center space-x-6 text-textMuted">
                            <span>${colorSpec}</span>
                            ${sizeSpec ? `<span>${sizeSpec}</span>` : ''}
                        </div>
                        <span class="font-medium text-textDark">NT.${itemSubtotal.toLocaleString()}</span>
                    </div>
                </div>
            </div>
        `;
    }).join('');

    updateCheckoutTotals(selectedItems);
}

function updateCheckoutTotals(selectedItems) {
    const totalQty = selectedItems.reduce((sum, item) => sum + (Number(item.quantity) || 1), 0);
    const subtotal = selectedItems.reduce((sum, item) => sum + (Number(item.price) || 0) * (Number(item.quantity) || 1), 0);

    const countEl = document.getElementById('checkout-total-count');
    const subtotalEl = document.getElementById('checkout-subtotal');
    const grandTotalEl = document.getElementById('checkout-grand-total');

    if (countEl) countEl.textContent = totalQty;
    if (subtotalEl) subtotalEl.textContent = subtotal.toLocaleString();
    if (grandTotalEl) grandTotalEl.textContent = subtotal.toLocaleString();
}

function updateCheckoutQuantity(itemId, newQty) {
    const item = getAllItems().find(i => i.id === itemId);
    if (item) {
        item.quantity = parseInt(newQty, 10) || 1;
        saveCartData(cartData);
        renderCheckoutPage();
    }
}

function removeCheckoutItem(itemId) {
    const item = getAllItems().find(i => i.id === itemId);
    if (item) {
        item.selected = false;
        saveCartData(cartData);
        renderCheckoutPage();
    }
}

function continueShopping() {
    window.location.href = 'cart.html';
}

function closeCartPage() {
    if (window.history.length > 1 && document.referrer) {
        window.history.back();
    } else {
        window.location.href = 'index.html';
    }
}

function proceedToCheckoutForm() {
    const selectedItems = getAllItems().filter(i => i.selected);
    if (selectedItems.length === 0) {
        showToast('請至少保留一項結帳商品', 'fa-circle-exclamation', 'text-amber-400');
        return;
    }

    try {
        localStorage.removeItem(CART_STORAGE_KEY);
        sessionStorage.clear();
    } catch (e) {
        console.error('重置實驗資料失敗:', e);
    }

    cartData = JSON.parse(JSON.stringify(defaultCartData));
    saveCartData(cartData);

    window.location.href = 'thank_you.html';
}

// ==========================================
// 9. 購物車規格編輯彈窗 (動態讀取 products.json 替換顏色與尺碼)
// ==========================================
let cachedProductsCatalog = null;
let editingVariantState = {
    itemId: null,
    productData: null,
    selectedColor: '',
    selectedSize: '',
    selectedImage: ''
};

async function fetchProductsCatalog() {
    if (cachedProductsCatalog) return cachedProductsCatalog;
    const res = await fetch('products.json');
    if (!res.ok) throw new Error('無法讀取 products.json');
    cachedProductsCatalog = await res.json();
    return cachedProductsCatalog;
}

async function openVariantModal(itemId) {
    const item = getAllItems().find(i => i.id === itemId);
    if (!item) return;

    const pId = item.productId ? String(item.productId) : String(item.id);

    let product = null;
    try {
        const catalog = await fetchProductsCatalog();
        product = catalog[pId] || null;
    } catch (err) {
        console.error('讀取商品規格資料失敗:', err);
    }

    if (!product) {
        showToast('此預設範例商品暫無可切換的後台規格', 'fa-circle-info', 'text-amber-400');
        return;
    }

    const parts = (item.variant || '').split('/').map(s => s.trim());
    const currentColor = parts[0] || (product.colors && product.colors[0]?.name) || '';
    const currentSize = parts[1] || (product.sizes && product.sizes[0]) || '';

    editingVariantState = {
        itemId: item.id,
        productData: product,
        selectedColor: currentColor,
        selectedSize: currentSize,
        selectedImage: item.image
    };

    const imgEl = document.getElementById('variant-modal-img');
    const priceEl = document.getElementById('variant-modal-price');
    const origPriceEl = document.getElementById('variant-modal-orig-price');
    const titleEl = document.getElementById('variant-modal-title');

    if (imgEl) imgEl.src = item.image;
    if (priceEl) priceEl.textContent = product.price ?? item.price;
    if (origPriceEl) origPriceEl.textContent = (product.originalPrice ?? item.originalPrice) ? `NT $${product.originalPrice ?? item.originalPrice}` : '';
    if (titleEl) titleEl.textContent = product.title || item.title;

    renderVariantModalOptions();

    const backdrop = document.getElementById('variant-modal-backdrop');
    const modal = document.getElementById('variant-modal');
    if (!backdrop || !modal) return;

    backdrop.classList.remove('hidden');
    modal.classList.remove('pointer-events-none');
    setTimeout(() => {
        backdrop.classList.remove('opacity-0');
        modal.classList.remove('translate-y-full');
    }, 10);
    document.body.style.overflow = 'hidden';
}

function closeVariantModal() {
    const backdrop = document.getElementById('variant-modal-backdrop');
    const modal = document.getElementById('variant-modal');
    if (!backdrop || !modal) return;

    modal.classList.add('translate-y-full', 'pointer-events-none');
    backdrop.classList.add('opacity-0');
    setTimeout(() => {
        backdrop.classList.add('hidden');
        document.body.style.overflow = '';
    }, 300);
}

function renderVariantModalOptions() {
    const { productData, selectedColor, selectedSize } = editingVariantState;
    if (!productData) return;

    const colorSection = document.getElementById('variant-modal-color-section');
    const colorsContainer = document.getElementById('variant-modal-colors');
    const colorNameEl = document.getElementById('variant-modal-color-name');

    const sizeSection = document.getElementById('variant-modal-size-section');
    const sizesContainer = document.getElementById('variant-modal-sizes');
    const sizeNameEl = document.getElementById('variant-modal-size-name');

    const selectedTextEl = document.getElementById('variant-modal-selected-text');

    const colors = Array.isArray(productData.colors) ? productData.colors : [];
    if (colors.length > 0 && colorSection && colorsContainer) {
        colorSection.classList.remove('hidden');
        if (colorNameEl) colorNameEl.textContent = selectedColor;

        colorsContainer.innerHTML = colors.map(c => {
            const isSelected = c.name === selectedColor;
            const thumb = c.swatch || (c.images && c.images[0]) || '';
            const escapedColor = c.name.replace(/'/g, "\\'");

            return `
                <button type="button" onclick="selectModalVariantColor('${escapedColor}')"
                    class="flex items-center space-x-1.5 px-2.5 py-1.5 rounded-lg border text-xs transition cursor-pointer ${
                        isSelected
                            ? 'border-black bg-black text-white font-bold'
                            : 'border-gray-200 bg-gray-50 text-gray-700 hover:border-gray-400'
                    }">
                    ${thumb ? `<img src="${thumb}" alt="${c.name}" class="w-5 h-5 rounded object-cover flex-shrink-0">` : ''}
                    <span>${c.name}</span>
                </button>
            `;
        }).join('');
    } else if (colorSection) {
        colorSection.classList.add('hidden');
    }

    const sizes = Array.isArray(productData.sizes) ? productData.sizes : [];
    if (sizes.length > 0 && sizeSection && sizesContainer) {
        sizeSection.classList.remove('hidden');
        if (sizeNameEl) sizeNameEl.textContent = selectedSize;

        sizesContainer.innerHTML = sizes.map(sz => {
            const isSelected = sz === selectedSize;
            const escapedSize = String(sz).replace(/'/g, "\\'");
            return `
                <button type="button" onclick="selectModalVariantSize('${escapedSize}')"
                    class="py-2 rounded-lg border text-xs font-medium text-center transition cursor-pointer ${
                        isSelected
                            ? 'border-black bg-black text-white font-bold'
                            : 'border-gray-200 bg-white text-gray-700 hover:border-gray-400'
                    }">
                    ${sz}
                </button>
            `;
        }).join('');
    } else if (sizeSection) {
        sizeSection.classList.add('hidden');
    }

    if (selectedTextEl) {
        const displayParts = [selectedColor, selectedSize].filter(Boolean);
        selectedTextEl.textContent = displayParts.join(' / ') || '-';
    }
}

function selectModalVariantColor(colorName) {
    editingVariantState.selectedColor = colorName;
    const colors = editingVariantState.productData?.colors || [];
    const colorObj = colors.find(c => c.name === colorName);

    if (colorObj) {
        const nextImg = (colorObj.images && colorObj.images[0]) || colorObj.swatch;
        if (nextImg) {
            editingVariantState.selectedImage = nextImg;
            const imgEl = document.getElementById('variant-modal-img');
            if (imgEl) imgEl.src = nextImg;
        }
    }
    renderVariantModalOptions();
}

function selectModalVariantSize(sizeName) {
    editingVariantState.selectedSize = sizeName;
    renderVariantModalOptions();
}

function confirmVariantChange() {
    const { itemId, selectedColor, selectedSize, selectedImage } = editingVariantState;
    if (!itemId) return;

    const newVariantStr = [selectedColor, selectedSize].filter(Boolean).join(' / ');

    let targetStore = null;
    let targetItemIndex = -1;

    for (const store of cartData) {
        const idx = store.items.findIndex(i => i.id === itemId);
        if (idx !== -1) {
            targetStore = store;
            targetItemIndex = idx;
            break;
        }
    }

    if (!targetStore || targetItemIndex === -1) {
        closeVariantModal();
        return;
    }

    const currentItem = targetStore.items[targetItemIndex];

    if (currentItem.variant === newVariantStr) {
        closeVariantModal();
        return;
    }

    let duplicateItem = null;
    for (const store of cartData) {
        const found = store.items.find(
            i => i.id !== itemId &&
                 String(i.productId) === String(currentItem.productId) &&
                 i.variant === newVariantStr
        );
        if (found) {
            duplicateItem = found;
            break;
        }
    }

    if (duplicateItem) {
        duplicateItem.quantity = (Number(duplicateItem.quantity) || 1) + (Number(currentItem.quantity) || 1);
        duplicateItem.selected = duplicateItem.selected || currentItem.selected;
        targetStore.items.splice(targetItemIndex, 1);
        cartData = cartData.filter(s => s.items.length > 0);
    } else {
        currentItem.variant = newVariantStr;
        currentItem.variantColor = VARIANT_COLOR_HEX[selectedColor] || currentItem.variantColor || '#9ca3af';
        if (selectedImage) {
            currentItem.image = selectedImage;
        }
    }

    saveCartData(cartData);
    closeVariantModal();
    renderCart();
    showToast(`已更新為「${newVariantStr}」`, 'fa-circle-check', 'text-emerald-400');
}