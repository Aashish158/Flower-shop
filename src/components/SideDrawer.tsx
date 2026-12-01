"use client";

import React from "react";
import { useShop } from "@/context/ShopContext";

export default function SideDrawer() {
  const {
    cart,
    favourites,
    drawerMode,
    setDrawerMode,
    toast,
    showToast,
    addToCart,
    updateCartQty,
    totalCartItems,
    totalCartPrice,
    totalFavourites,
  } = useShop();

  const drawerTitle =
    drawerMode === "cart"
      ? "Your Cart"
      : drawerMode === "wishlist"
        ? "Saved Favourites"
        : "Visit Our Shop";

  return (
    <>
      {drawerMode !== null && (
        <div
          className="drawer-backdrop"
          onClick={() => setDrawerMode(null)}
        />
      )}
      <aside
        className={`side-drawer${drawerMode !== null ? " is-open" : ""}`}
        aria-hidden={drawerMode === null}
        aria-label={drawerTitle}
      >
        <div className="drawer-header">
          <h2>{drawerTitle}</h2>
          <button
            type="button"
            className="drawer-close"
            aria-label="Close panel"
            onClick={() => setDrawerMode(null)}
          >
            &times;
          </button>
        </div>

        <div className="drawer-body">
          {drawerMode === "cart" && (
            <>
              {totalCartItems === 0 ? (
                <p className="drawer-empty">
                  Your bag is empty. Add your favorite bouquet to get started.
                </p>
              ) : (
                <>
                  {Object.values(cart).map((item) => (
                    <div key={item.name} className="drawer-item">
                      <div>
                        <div className="drawer-item-title">{item.name}</div>
                        <div className="drawer-item-meta">
                          Rs. {item.price}
                          {item.unit ? ` ${item.unit}` : ""}
                        </div>
                      </div>
                      <div className="drawer-qty-controls">
                        <button
                          type="button"
                          className="qty-btn"
                          aria-label={`Decrease quantity of ${item.name}`}
                          onClick={() => updateCartQty(item.name, -1)}
                        >
                          −
                        </button>
                        <span>{item.qty}</span>
                        <button
                          type="button"
                          className="qty-btn"
                          aria-label={`Increase quantity of ${item.name}`}
                          onClick={() => updateCartQty(item.name, 1)}
                        >
                          +
                        </button>
                      </div>
                    </div>
                  ))}
                  <div className="drawer-summary">
                    <div className="drawer-total-row">
                      <span>Subtotal</span>
                      <span>Rs. {totalCartPrice}</span>
                    </div>
                    <button
                      type="button"
                      className="drawer-primary-btn"
                      onClick={() => {
                        showToast(
                          "Order summary prepared! Call +977 98234599 to confirm delivery."
                        );
                        setDrawerMode(null);
                      }}
                    >
                      Request Order via Shop
                    </button>
                  </div>
                </>
              )}
            </>
          )}

          {drawerMode === "wishlist" && (
            <>
              {totalFavourites === 0 ? (
                <p className="drawer-empty">
                  No saved flowers yet. Tap the heart icon on any bouquet to
                  save it.
                </p>
              ) : (
                Object.entries(favourites).map(([name, price]) => (
                  <div key={name} className="drawer-item">
                    <div>
                      <div className="drawer-item-title">{name}</div>
                      <div className="drawer-item-meta">Rs. {price}</div>
                    </div>
                    <button
                      type="button"
                      className="add-cart-btn add-cart-btn-sm"
                      onClick={() => addToCart(name, price)}
                    >
                      Add to cart
                    </button>
                  </div>
                ))
              )}
            </>
          )}

          {drawerMode === "store" && (
            <>
              <div className="store-card">
                <strong>Blush &amp; Blooms</strong>
                <span>Location: Baniyatarheight, near peepal bot, Tokha-8</span>
                <span>
                  Hours: 8:30 am – 10:00 pm (Free delivery on Saturday)
                </span>
                <span>
                  Phone: <a href="tel:+97798234599">+977 98234599</a>
                </span>
              </div>
              <p className="drawer-empty">
                Visit our boutique in Tokha-8 for custom bouquets, seasonal
                flowers, and festival garlands.
              </p>
            </>
          )}
        </div>
      </aside>

      {toast && (
        <div className="toast" role="status" aria-live="polite">
          {toast}
        </div>
      )}
    </>
  );
}
