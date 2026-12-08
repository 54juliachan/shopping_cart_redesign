// 購物車初始資料集 (依據截圖內容設定)
        const cartData = [
            {
                storeId: "store-1",
                storeName: "Dazy",
                items: [
                    {
                        id: 1,
                        title: "DAZY 女士休闲纯色系带短袖T恤，夏季",
                        variant: "黄色 / M",
                        variantColor: "#facc15",
                        price: 157,
                        originalPrice: 217,
                        quantity: 1,
                        image: "https://images.unsplash.com/photo-1521572267360-ee0c2909d518?w=300&auto=format&fit=crop&q=80",
                        selected: false
                    },
                    {
                        id: 2,
                        title: "DAZY 女士纯色落肩长袖单排扣休闲衬衫",
                        variant: "黄色 / M",
                        variantColor: "#facc15",
                        price: 169,
                        originalPrice: 280,
                        quantity: 1,
                        image: "https://images.unsplash.com/photo-1598554747436-c9293d6a588f?w=300&auto=format&fit=crop&q=80",
                        selected: false
                    },
                    {
                        id: 3,
                        title: "DAZY 纯色高腰裙、铅笔裙秋冬半身裙",
                        variant: "黑色 / XL",
                        variantColor: "#262626",
                        price: 158,
                        originalPrice: 258,
                        quantity: 1,
                        image: "https://images.unsplash.com/photo-1583496661160-fb5886a0aaaa?w=300&auto=format&fit=crop&q=80",
                        selected: false
                    }
                ]
            },
            {
                storeId: "store-2",
                storeName: "FRIFUL Weekend",
                items: [
                    {
                        id: 4,
                        title: "FRIFUL 女士休闲纯色荷叶边吊带上衣，...",
                        variant: "白色 / M",
                        variantColor: "#e5e5e5",
                        price: 179,
                        originalPrice: 248,
                        quantity: 1,
                        image: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=300&auto=format&fit=crop&q=80",
                        selected: false
                    }
                ]
            },
            {
                storeId: "store-3",
                storeName: "Dazy SPICE",
                items: [
                    {
                        id: 5,
                        title: "DAZY 女款寬鬆休閒度假風襯衫，夏季新...",
                        variant: "黄色 / M",
                        variantColor: "#facc15",
                        price: 301,
                        originalPrice: 417,
                        quantity: 1,
                        image: "https://images.unsplash.com/photo-1604014237800-1c9102c219da?w=300&auto=format&fit=crop&q=80",
                        selected: false
                    }
                ]
            },
            {
                storeId: "store-4",
                storeName: "Soleia",
                items: [
                    {
                        id: 6,
                        title: "Soleia 長袖不對稱肩針織提花寬鬆開衫...",
                        variant: "杏色 / S",
                        variantColor: "#fde68a",
                        price: 245,
                        originalPrice: 350,
                        quantity: 1,
                        image: "https://images.unsplash.com/photo-1576995853123-5a10305d93c0?w=300&auto=format&fit=crop&q=80",
                        selected: false
                    }
                ]
            }
        ];

        // 渲染購物車介面
        function renderCart() {
            const container = document.getElementById('cart-items-container');
            container.innerHTML = '';

            let totalItemsCount = 0;

            cartData.forEach(store => {
                totalItemsCount += store.items.length;
                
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
                    storeHtml += `
                        <div class="flex items-start space-x-2.5">
                            <div class="pt-7">
                                <input type="checkbox" class="custom-checkbox" 
                                    ${item.selected ? 'checked' : ''} 
                                    onchange="toggleItemSelect(${item.id}, this.checked)">
                            </div>

                            <div class="relative w-20 h-24 flex-shrink-0 bg-gray-100 rounded-sm overflow-hidden">
                                <img src="${item.image}" alt="${item.title}" class="w-full h-full object-cover">
                                <span class="absolute top-1 left-1 bg-black/20 text-white p-0.5 rounded backdrop-blur-xs flex items-center justify-center w-4 h-4">
                                    <i class="fa-solid fa-rotate text-[9px]"></i>
                                </span>
                            </div>

                            <div class="flex-1 min-w-0 flex flex-col justify-between h-24 py-0.5">
                                <div>
                                    <div class="flex items-start justify-between">
                                        <h3 class="text-xs text-textDark line-clamp-1 pr-1 font-normal">${item.title}</h3>
                                        <button onclick="deleteItem(${item.id})" class="text-gray-600 hover:text-red-500 transition px-1">
                                            <i class="fa-regular fa-trash-can text-xs"></i>
                                        </button>
                                    </div>
                                    
                                    <div class="inline-flex items-center bg-gray-50 text-textMuted text-[10px] px-1.5 py-0.5 rounded mt-1 cursor-pointer">
                                        <span class="w-2 h-2 rounded-full mr-1 inline-block" style="background-color: ${item.variantColor}"></span>
                                        <span>${item.variant}</span>
                                        <i class="fa-solid fa-chevron-right text-[8px] ml-1 text-gray-400"></i>
                                    </div>
                                </div>

                                <div class="flex items-baseline justify-between">
                                    <div class="flex items-baseline space-x-0.5">
                                        <span class="text-[10px] font-bold text-brandRed">NT $</span>
                                        <span class="text-lg font-bold text-brandRed leading-none">${item.price}</span>
                                        <span class="text-[10px] text-textLight line-through ml-1">NT $${item.originalPrice}</span>
                                    </div>

                                    <div class="relative inline-block">
                                        <select onchange="updateQuantity(${item.id}, this.value)" class="appearance-none bg-gray-100 text-xs font-medium pl-2.5 pr-5 py-0.5 rounded text-textDark border-none focus:outline-none cursor-pointer">
                                            ${[1,2,3,4,5,6,7,8,9,10].map(qty => `<option value="${qty}" ${item.quantity === qty ? 'selected' : ''}>${qty}</option>`).join('')}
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

            document.getElementById('total-count-badge').textContent = `(${totalItemsCount})`;

            const allItems = getAllItems();
            const allSelected = allItems.length > 0 && allItems.every(i => i.selected);
            document.getElementById('select-all-top').checked = allSelected;

            updateTotals();
        }

        // 取得所有商品的陣列
        function getAllItems() {
            return cartData.flatMap(s => s.items);
        }

        // 切換「全選」狀態
        function toggleSelectAll(checked) {
            cartData.forEach(store => {
                store.items.forEach(item => {
                    item.selected = checked;
                });
            });
            renderCart();
        }

        // 切換「單一商家全選」狀態
        function toggleStoreSelect(storeId, checked) {
            const store = cartData.find(s => s.storeId === storeId);
            if (store) {
                store.items.forEach(item => {
                    item.selected = checked;
                });
            }
            renderCart();
        }

        // 切換「單一商品」選取狀態
        function toggleItemSelect(itemId, checked) {
            const item = getAllItems().find(i => i.id === itemId);
            if (item) {
                item.selected = checked;
            }
            renderCart();
        }

        // 更新商品數量
        function updateQuantity(itemId, newQty) {
            const item = getAllItems().find(i => i.id === itemId);
            if (item) {
                item.quantity = parseInt(newQty);
            }
            updateTotals();
        }

        // 刪除商品
        function deleteItem(itemId) {
            cartData.forEach(store => {
                store.items = store.items.filter(i => i.id !== itemId);
            });
            renderCart();
        }

        // 計算底部總金額
        function updateTotals() {
            let totalAmount = 0;

            getAllItems().forEach(item => {
                if (item.selected) {
                    totalAmount += item.price * item.quantity;
                }
            });

            document.getElementById('grand-total').textContent = totalAmount.toLocaleString();
        }

        // 變更配送地址
        function changeAddress() {
            const current = document.getElementById('address-text').textContent;
            const newAddr = prompt("請輸入新的配送地址：", current);
            if (newAddr && newAddr.trim() !== "") {
                document.getElementById('address-text').textContent = newAddr.trim();
            }
        }

        // 結帳邏輯
        function checkout() {
            const selectedItems = getAllItems().filter(i => i.selected);
            if (selectedItems.length === 0) {
                alert("請先勾選要結帳的商品！");
                return;
            }
            const total = document.getElementById('grand-total').textContent;
            alert(`已選擇 ${selectedItems.length} 項商品，總計 NT$ ${total}。正在進入結帳頁面...`);
        }

        // 更多選項功能
        function showOptionsModal() {
            alert("編輯購物車選單");
        }

        // 頁面載入後自動渲染購物車
        window.onload = function() {
            renderCart();
        };

        // 輪播圖滑動頁碼更新
        function updateCarouselPage(container) {
            const width = container.offsetWidth;
            if (width > 0) {
                const currentPage = Math.round(container.scrollLeft / width) + 1;
                document.getElementById('carousel-page-indicator').textContent = `${currentPage}/8`;
            }
        }

        // 開啟交貨資訊彈窗
        function openDeliveryModal() {
            const backdrop = document.getElementById('delivery-modal-backdrop');
            const sheet = document.getElementById('delivery-modal');
            backdrop.classList.remove('hidden');
            setTimeout(() => {
                backdrop.classList.remove('opacity-0');
                sheet.classList.remove('hidden-sheet');
            }, 10);
            document.body.style.overflow = 'hidden';
        }

        // 關閉交貨資訊彈窗
        function closeDeliveryModal() {
            const backdrop = document.getElementById('delivery-modal-backdrop');
            const sheet = document.getElementById('delivery-modal');
            sheet.classList.add('hidden-sheet');
            backdrop.classList.add('opacity-0');
            setTimeout(() => {
                backdrop.classList.add('hidden');
                document.body.style.overflow = '';
            }, 300);
        }

        // 開啟評價彈窗
        function openReviewModal() {
            const backdrop = document.getElementById('review-modal-backdrop');
            const sheet = document.getElementById('review-modal');
            backdrop.classList.remove('hidden');
            setTimeout(() => {
                backdrop.classList.remove('opacity-0');
                sheet.classList.remove('hidden-sheet');
            }, 10);
            document.body.style.overflow = 'hidden';
        }

        // 關閉評價彈窗
        function closeReviewModal() {
            const backdrop = document.getElementById('review-modal-backdrop');
            const sheet = document.getElementById('review-modal');
            sheet.classList.add('hidden-sheet');
            backdrop.classList.add('opacity-0');
            setTimeout(() => {
                backdrop.classList.add('hidden');
                document.body.style.overflow = '';
            }, 300);
        }

        // 選擇顏色邏輯
        function selectColor(element, colorName, imageUrl) {
            document.querySelectorAll('.color-option').forEach(el => el.classList.remove('active'));
            element.classList.add('active');
            document.getElementById('selected-color-text').textContent = colorName;
            
            if(imageUrl) {
                document.getElementById('main-product-img').src = imageUrl;
                // 切換顏色時自動捲動回第一張圖
                const carousel = document.getElementById('image-carousel');
                if(carousel) carousel.scrollLeft = 0;
            }
        }

        // 選擇尺寸邏輯
        function selectSize(element, sizeName) {
            document.querySelectorAll('.size-option').forEach(el => el.classList.remove('active'));
            element.classList.add('active');
            document.getElementById('selected-size-text').textContent = sizeName;
        }

        // 收藏切換
        let isWishlisted = false;
        function toggleWishlist() {
            isWishlisted = !isWishlisted;
            const icon = document.getElementById('wishlist-icon');
            if(isWishlisted) {
                if(icon) icon.className = 'fa-solid fa-heart text-base text-brandRed';
            } else {
                if(icon) icon.className = 'fa-regular fa-heart text-base text-gray-700';
            }
        }

        // 評價點贊
        function toggleHelpful(btn) {
            btn.classList.toggle('text-black');
            btn.classList.toggle('font-bold');
        }

        // 加入購物車通知
        function addToCart() {
            const color = document.getElementById('selected-color-text').textContent;
            const size = document.getElementById('selected-size-text').textContent;
            alert(`已成功將商品（顏色: ${color}，尺寸: ${size}）加入購物車！`);
        }

        // Header Heart Button Toggle
        let isHeaderHearted = false;
        function toggleHeaderHeart() {
            isHeaderHearted = !isHeaderHearted;
            const icon = document.getElementById('header-heart-icon');
            if (isHeaderHearted) {
                icon.className = 'fa-solid fa-heart text-xl text-white scale-110 transition';
            } else {
                icon.className = 'fa-regular fa-heart text-xl text-white transition';
            }
        }

        // Product Card Heart Button Toggle
        function toggleCardHeart(event, btn) {
            event.stopPropagation(); // Prevent card navigation click
            const icon = btn.querySelector('i');
            if (icon.classList.contains('fa-regular')) {
                icon.className = 'fa-solid fa-heart text-xs text-[#e06d75] animate-bounce';
                setTimeout(() => icon.classList.remove('animate-bounce'), 500);
            } else {
                icon.className = 'fa-regular fa-heart text-xs text-gray-600';
            }
        }

        // Category Tab Switcher
        function selectCategory(selectedBtn) {
            document.querySelectorAll('.category-tab').forEach(btn => {
                btn.classList.remove('active', 'text-white', 'font-bold');
                btn.classList.add('text-rose-100');
            });
            selectedBtn.classList.add('active', 'text-white');
            selectedBtn.classList.remove('text-rose-100');
        }

        // Feed Tab Switcher
        function selectFeedTab(selectedBtn) {
            document.querySelectorAll('.feed-tab').forEach(btn => {
                btn.classList.remove('active', 'bg-black', 'text-white');
                btn.classList.add('bg-white', 'text-textMuted');
            });
            selectedBtn.classList.add('active', 'bg-black', 'text-white');
            selectedBtn.classList.remove('bg-white', 'text-textMuted');
        }

        // Bottom Navigation Active Switcher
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

         // Global Application State
        let cartCount = 99;
        let isGridView = true; // true = 2-column, false = 1-column list
        let isHeaderFavorited = false;

        const searchInput = document.getElementById('search-input');
        const clearBtn = document.getElementById('clear-input-btn');
        const productContainer = document.getElementById('product-container');
        const layoutIcon = document.getElementById('layout-icon');
        const cartBadge = document.getElementById('cart-badge');

        // Initialize state
        handleInputChange();

        // 1. Search Bar Input logic
        function handleInputChange() {
            if (searchInput.value.trim().length > 0) {
                clearBtn.style.opacity = '1';
                clearBtn.style.pointerEvents = 'auto';
            } else {
                clearBtn.style.opacity = '0';
                clearBtn.style.pointerEvents = 'none';
            }
        }

        function clearInput() {
            searchInput.value = '';
            searchInput.focus();
            handleInputChange();
            showToast('已清除搜尋內容', 'fa-circle-xmark', 'text-amber-400');
        }

        function handleKeyPress(event) {
            if (event.key === 'Enter') {
                const query = searchInput.value.trim();
                if (query) {
                    showToast(`正在搜尋：「${query}」`, 'fa-magnifying-glass', 'text-blue-400');
                }
            }
        }

        // 2. Layout Grid Toggle (2-Column Grid vs 1-Column List)
        function toggleLayout() {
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

        // 3. Header Heart Wishlist Toggle
        function toggleHeaderHeart() {
            isHeaderFavorited = !isHeaderFavorited;
            const heartIcon = document.getElementById('header-heart-icon');
            const heartBtn = document.getElementById('header-heart-btn');

            heartBtn.classList.add('heart-bounce');
            setTimeout(() => heartBtn.classList.remove('heart-bounce'), 300);

            if (isHeaderFavorited) {
                heartIcon.className = 'fa-solid fa-heart text-xl text-rose-500';
                showToast('已加入我的收藏', 'fa-heart', 'text-rose-500');
            } else {
                heartIcon.className = 'fa-regular fa-heart text-xl text-gray-800';
                showToast('已取消收藏', 'fa-heart-crack', 'text-gray-400');
            }
        }

        // 4. Add Product to Cart Action
        function addToCart(productName) {
            cartCount++;
            cartBadge.textContent = cartCount > 99 ? '99+' : cartCount;
            
            // Bounce animation on floating cart button
            const floatingBtn = document.getElementById('floating-cart-btn');
            floatingBtn.classList.add('scale-110');
            setTimeout(() => floatingBtn.classList.remove('scale-110'), 200);

            showToast(`已成功加入購物車！`, 'fa-cart-plus', 'text-emerald-400');
        }

        // 5. Category Circle Filter
        function filterCategory(categoryName) {
            searchInput.value = `灰色外套 ${categoryName}`;
            handleInputChange();
            showToast(`已篩選分類：「${categoryName}」`, 'fa-filter', 'text-indigo-400');
        }

        // 6. Secondary Dropdown Filter Chips Toggle
        function toggleChip(buttonElement, filterName) {
            buttonElement.classList.toggle('active');
            const isActive = buttonElement.classList.contains('active');
            if (isActive) {
                showToast(`已套用「${filterName}」篩選`, 'fa-check', 'text-emerald-400');
            } else {
                showToast(`已取消「${filterName}」篩選`, 'fa-xmark', 'text-gray-400');
            }
        }

        // 7. Sort Options Handler
        function switchSort(sortType) {
            const recommendBtn = document.getElementById('sort-recommend');
            const popularBtn = document.getElementById('sort-popular');
            const priceBtn = document.getElementById('sort-price');

            // Reset active classes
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

        // Helper Functions
        function triggerCamera() {
            showToast('開啟以圖搜圖相機...', 'fa-camera', 'text-rose-400');
        }

        function goBack() {
            showToast('返回搜尋頁面', 'fa-chevron-left');
        }

        function openCart() {
            showToast(`前往購物車 (${cartCount})`, 'fa-cart-shopping');
        }

        function toggleFilterDrawer() {
            showToast('開啟高級篩選面板', 'fa-sliders', 'text-purple-400');
        }

        // Toast Notification System
        let toastTimeout;
        function showToast(message, iconClass = 'fa-circle-check', iconColorClass = 'text-emerald-400') {
            const toast = document.getElementById('toast');
            const toastMsg = document.getElementById('toast-msg');
            const toastIcon = document.getElementById('toast-icon');

            toastMsg.textContent = message;
            toastIcon.className = `fa-solid ${iconClass} ${iconColorClass}`;

            toast.classList.remove('opacity-0', 'pointer-events-none', 'translate-y-2');
            toast.classList.add('opacity-100', 'translate-y-0');

            clearTimeout(toastTimeout);
            toastTimeout = setTimeout(() => {
                toast.classList.remove('opacity-100', 'translate-y-0');
                toast.classList.add('opacity-0', 'pointer-events-none', 'translate-y-2');
            }, 2000);
        }