
export class Shop {
    constructor(container, onBuyCursor, initialCursorCount = 0) {
        this.container = container;
        this.onBuyCursor = onBuyCursor;

        this.boutiqueElement = null;

        this.cursorCount = initialCursorCount;

        this.cursorPriceElement = null;
        this.cursorCountElement = null;
        this.cursorBuyButton = null;
    }

    getCursorPrice() {
        return 10 + this.cursorCount * 3;
    }

    updateCursorDisplay() {
        if (this.cursorPriceElement) {
            this.cursorPriceElement.textContent = this.getCursorPrice().toString();
        }
        if (this.cursorCountElement) {
            this.cursorCountElement.textContent = this.cursorCount.toString();
        }
    }

    handleBuyCursorClick() {
        const price = this.getCursorPrice();

        if (typeof this.onBuyCursor === "function") {
            const success = this.onBuyCursor(price, this.cursorCount);
            if (!success) {
                this.showPurchaseError();
                return;
            }
        }

        this.cursorCount += 1;
        this.updateCursorDisplay();
        this.showPurchaseSuccess();
    }

    showPurchaseSuccess() {
        const item = this.boutiqueElement.querySelector(".item");
        if (item) {
            item.classList.add("purchase-success");
            setTimeout(() => {
                item.classList.remove("purchase-success");
            }, 600);
        }
    }

    showPurchaseError() {
        const button = this.cursorBuyButton;
        if (button) {
            button.classList.add("purchase-error");
            setTimeout(() => {
                button.classList.remove("purchase-error");
            }, 600);
        }
    }

    updateButtonState(currentCookies) {
        const price = this.getCursorPrice();
        if (this.cursorBuyButton) {
            if (currentCookies < price) {
                this.cursorBuyButton.disabled = true;
                this.cursorBuyButton.classList.add("disabled");
            } else {
                this.cursorBuyButton.disabled = false;
                this.cursorBuyButton.classList.remove("disabled");
            }
        }
    }

    render() {
        if (this.boutiqueElement) return this.boutiqueElement;
      
        this.boutiqueElement = document.createElement("section");
        this.boutiqueElement.id = "shop-boutique";

        this.boutiqueElement.innerHTML = `
            <h2>Boutique</h2>
            <div class="shop-items">
                <div class="item cursor-item">
                    <div class="item-header">
                        <span class="item-name">Cursor</span>
                        <span class="item-gain">+0.1 cookie / sec par curseur</span>
                    </div>
                    <div class="item-body">
                        <span class="item-price-label">Prix :</span>
                        <span class="item-price-value" data-item="cursor"></span>
                        <span class="item-count-label">Possédés :</span>
                        <span class="item-count-value" data-item="cursor-count">0</span>
                        <button class="buy-cursor">Acheter</button>
                    </div>
                </div>
            </div>
        `;

        this.cursorPriceElement = this.boutiqueElement.querySelector(
            '.item-price-value[data-item="cursor"]'
        );
        this.cursorCountElement = this.boutiqueElement.querySelector(
            '.item-count-value[data-item="cursor-count"]'
        );
        this.cursorBuyButton = this.boutiqueElement.querySelector(".buy-cursor");

        this.updateCursorDisplay();

        if (this.cursorBuyButton) {
            this.cursorBuyButton.addEventListener("click", () => {
                this.handleBuyCursorClick();
            });
        }

        if (this.container instanceof HTMLElement) {
            this.container.append(this.boutiqueElement);
        }

        return this.boutiqueElement;
    }
}