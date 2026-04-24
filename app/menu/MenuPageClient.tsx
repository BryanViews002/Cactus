'use client';

import { useState } from 'react';
import Link from 'next/link';
import MenuTabs from '@/components/MenuTabs/MenuTabs';
import WaterRipple from '@/components/WaterRipple/WaterRipple';
import AnimatedText from '@/components/AnimatedText/AnimatedText';
import styles from './MenuPage.module.css';

/* ─── Menu Data ─────────────────────────────────────────── */
const MENU_DATA: Record<string, { name: string; desc: string; price: string }[]> = {
  Breakfast: [
    { name: 'Eggs Benedict', desc: 'Free-range poached eggs on house-baked English muffins, silky hollandaise, slow-cured salmon, toasted capers.', price: '₦4,200' },
    { name: 'Full Cactus Breakfast', desc: 'Two free-range eggs your way, grilled turkey sausage, grilled tomato, sautéed mushrooms, baked beans, toast.', price: '₦5,500' },
    { name: 'Avocado Toast', desc: 'Sourdough from our bakery, smashed avocado, poached egg, chilli flakes, microgreens, lemon zest.', price: '₦3,800' },
    { name: 'French Toast', desc: 'Thick-cut brioche dipped in vanilla custard, pan-fried to golden perfection, served with fresh berries and maple syrup.', price: '₦3,500' },
    { name: 'Breakfast Burrito', desc: 'Scrambled eggs, turkey bacon, cheddar, avocado, salsa, and sour cream wrapped in a warm flour tortilla.', price: '₦4,500' },
    { name: 'Banana Pancakes', desc: 'Fluffy stack with fresh banana, honey butter, candied pecans, and warm maple syrup.', price: '₦3,200' },
    { name: 'Smoked Salmon Bagel', desc: 'Toasted sesame bagel, cream cheese, Norwegian smoked salmon, red onion, cucumber, fresh dill.', price: '₦4,800' },
    { name: 'Açaí Bowl', desc: 'Blended açaí base with granola, fresh strawberries, banana, coconut flakes, and local honey.', price: '₦3,000' },
  ],
  Starters: [
    { name: 'Calamari Fritti', desc: 'Crispy rings of fresh squid with lemon aioli and a side of roasted tomato salsa. Light, addictive, and unapologetically good.', price: '₦5,200' },
    { name: 'Prawn Cocktail', desc: 'Chilled tiger prawns with our house Marie Rose, shredded lettuce, avocado, and brown bread.', price: '₦6,500' },
    { name: 'Chicken Satay', desc: 'Marinated chicken skewers with a rich peanut dipping sauce, fresh cucumber ribbons, and coriander.', price: '₦5,800' },
    { name: 'Bruschetta Trio', desc: 'House-baked sourdough with three toppings: heirloom tomato & basil, mushroom & truffle, and smoked salmon.', price: '₦4,500' },
    { name: 'Pepper Soup', desc: 'Our Lagos classic — deeply spiced goat meat pepper soup with uziza leaves, utazi, and freshly baked agege bread.', price: '₦5,000' },
    { name: 'Burrata Salad', desc: 'Creamy burrata on a bed of heritage tomatoes, rocket, roasted pine nuts, basil oil, and aged balsamic.', price: '₦6,200' },
    { name: 'Spring Rolls (6 pcs)', desc: 'Crispy rolls filled with minced chicken, carrots, spring onions, and glass noodles. Sweet chilli dipping sauce.', price: '₦4,800' },
    { name: 'Cactus Chicken Wings', desc: 'Slow-marinated wings tossed in our signature smoky-sweet Cactus glaze, served with blue cheese dip.', price: '₦5,500' },
  ],
  Mains: [
    { name: 'Beef Fillet Steak', desc: 'Prime 250g beef fillet, cooked to your preference, with truffle fries, wilted spinach, and red wine jus.', price: '₦22,000' },
    { name: 'Chicken Parmesan', desc: 'Crumbed chicken breast with San Marzano tomato sauce, melted mozzarella, fresh basil, on a bed of angel hair pasta.', price: '₦9,500' },
    { name: 'Surf & Turf', desc: 'Sirloin steak paired with two tiger prawns, grilled to order, garlic butter, asparagus, and hand-cut chips.', price: '₦24,500' },
    { name: 'Jollof Rice & Chicken', desc: 'Lagos-style jollof rice cooked with a rich tomato base, peppers, and seasoning, served with smoky whole grilled chicken.', price: '₦8,500' },
    { name: 'Fried Rice & Plantain', desc: 'Wok-fried rice with mixed vegetables, egg, and your choice of protein, with crispy fried sweet plantain.', price: '₦6,500' },
    { name: 'Fish & Chips', desc: 'Beer-battered market-fresh snapper fillet, triple-cooked chips, mushy peas, and house-made tartare sauce.', price: '₦10,500' },
    { name: 'Lamb Shank', desc: 'Slow-braised lamb shank in a rich Moroccan spice reduction, with saffron mash and preserved lemon gremolata.', price: '₦19,500' },
    { name: 'Vegetable Stir Fry', desc: 'Wok-tossed seasonal vegetables, tofu, cashew nuts, and ginger-soy sauce, served over fragrant jasmine rice.', price: '₦5,800' },
  ],
  Burgers: [
    { name: 'The Cactus Classic', desc: 'Double beef smash patty, cheddar, lettuce, tomato, pickles, and our house Cactus sauce on a toasted sesame bun.', price: '₦6,200' },
    { name: 'Surf & Turf Burger', desc: 'Prime beef patty topped with a seared tiger prawn, garlic aioli, avocado, and caramelised onion on brioche.', price: '₦10,500' },
    { name: 'Truffle Mushroom Burger', desc: 'Beef patty with sautéed wild mushrooms, truffle mayo, Swiss cheese, and rocket on a potato bun.', price: '₦8,500' },
    { name: 'Crispy Chicken Burger', desc: 'Buttermilk-fried chicken thigh, honey-sriracha glaze, coleslaw, dill pickles on a toasted brioche bun.', price: '₦7,200' },
    { name: 'BBQ Bacon Burger', desc: 'Beef patty, smoked turkey bacon, cheddar, onion rings, BBQ sauce, and jalapeños.', price: '₦8,000' },
    { name: 'The Lagoon Burger', desc: 'Grilled snapper fillet, avocado, mango salsa, chipotle mayo, and mixed leaves on a sesame bun.', price: '₦9,500' },
    { name: 'Plant-Based Burger', desc: 'House-spiced chickpea & black bean patty, hummus, roasted peppers, spinach, and tahini dressing.', price: '₦6,800' },
    { name: 'Nigerian Suya Burger', desc: 'Beef patty marinated in yaji spice, topped with caramelised onions, tomatoes, and cool yoghurt sauce.', price: '₦7,500' },
  ],
  Pizza: [
    { name: 'Margherita', desc: 'San Marzano tomato, fior di latte mozzarella, fresh basil, extra virgin olive oil. Perfection in its simplest form.', price: '₦7,000' },
    { name: 'Prawn & Garlic', desc: 'Tiger prawns, garlic cream base, mozzarella, rocket, lemon zest, and chilli flakes on a thin crispy base.', price: '₦12,000' },
    { name: 'BBQ Chicken', desc: 'Grilled chicken, smoky BBQ sauce, mozzarella, red onion, and coriander on a golden base.', price: '₦9,500' },
    { name: 'Four Seasons', desc: 'Quartered sections: mushroom & truffle, ham, artichoke, and olives on a classic tomato base.', price: '₦10,500' },
    { name: 'Pepperoni Feast', desc: 'Double mozzarella, generously loaded with premium pepperoni, fresh chillies, and oregano.', price: '₦9,000' },
    { name: 'Suya Chicken Pizza', desc: 'Spiced yaji chicken, caramelised onions, pepper sauce base, mozzarella, and garden egg slices.', price: '₦10,000' },
    { name: 'Truffle Funghi', desc: 'White truffle cream base, mixed wild mushrooms, gruyère, thyme, and a drizzle of truffle oil.', price: '₦11,500' },
    { name: 'Veggie Supreme', desc: 'Roasted capsicum, courgette, cherry tomatoes, spinach, olives, and sun-dried tomatoes on tomato sauce.', price: '₦8,500' },
  ],
  Pasta: [
    { name: 'Spaghetti Bolognese', desc: 'Slow-cooked prime beef ragù with San Marzano tomatoes, red wine, and freshly grated Parmigiano-Reggiano.', price: '₦5,000' },
    { name: 'Prawn Linguine', desc: 'Tiger prawns, cherry tomatoes, white wine, garlic, chilli, and fresh parsley over linguine.', price: '₦10,000' },
    { name: 'Chicken Alfredo', desc: 'Grilled chicken breast, pappardelle pasta, house Alfredo cream sauce, and aged Parmesan.', price: '₦8,500' },
    { name: 'Penne Arrabbiata', desc: 'San Marzano tomato, garlic, bird\'s eye chilli, and fresh basil — fiery, simple, and deeply satisfying.', price: '₦5,500' },
    { name: 'Lobster Tagliatelle', desc: 'Half lobster tail, homemade tagliatelle, lobster bisque cream, tarragon, and cherry tomatoes.', price: '₦18,000' },
    { name: 'Truffle Mac & Cheese', desc: 'House-made pasta shells in a four-cheese truffle béchamel, topped with crispy panko breadcrumbs.', price: '₦7,500' },
    { name: 'Mushroom Risotto', desc: 'Arborio rice cooked with wild mushrooms, truffle oil, and aged Parmigiano — rich, earthy, indulgent.', price: '₦8,000' },
    { name: 'Crab Spaghetti', desc: 'Fresh crab meat, spaghetti, lemon butter, capers, and a touch of cream. Light yet deeply coastal.', price: '₦12,500' },
  ],
  Seafood: [
    { name: 'Grilled Seafood Platter', desc: 'Tiger prawns, calamari, snapper fillet, and lobster tail over charcoal, served with herbed butter and lagoon salad.', price: '₦18,500' },
    { name: 'Whole Grilled Snapper', desc: '600g Lagos market snapper, marinated in lemon-herb butter, grilled whole and served with jollof rice.', price: '₦14,500' },
    { name: 'Lobster Thermidor', desc: 'Half lobster baked in a rich cognac and cream sauce, gruyère gratin, and hand-cut chips.', price: '₦28,000' },
    { name: 'Prawn Skewers', desc: 'Eight tiger prawns marinated in garlic, paprika, and lemon, grilled on skewers with a smoked pepper sauce.', price: '₦10,500' },
    { name: 'Nigerian Fish Stew', desc: 'Catfish slow-cooked in a rich tomato and pepper base with Lagos spices, served with eba or white rice.', price: '₦8,500' },
    { name: 'Crab Cakes', desc: 'Two pan-fried crab cakes with remoulade sauce, pickled cucumber, and a watercress salad.', price: '₦9,000' },
    { name: 'Tuna Steak', desc: 'Seared yellowfin tuna, sesame crust, wasabi mash, edamame, and soy-ginger dressing.', price: '₦16,500' },
    { name: 'Calamari a la Plancha', desc: 'Whole baby squid grilled with olive oil, garlic, lemon, fresh parsley, and smoky paprika.', price: '₦8,000' },
  ],
  Desserts: [
    { name: 'Molten Chocolate Cake', desc: 'Warm dark-chocolate fondant with a liquid dark chocolate centre, house-made vanilla ice cream, salted caramel.', price: '₦5,800' },
    { name: 'Strawberry Cheesecake', desc: 'New York-style baked cheesecake on a butter biscuit base with fresh Lagos strawberry compote.', price: '₦5,200' },
    { name: 'Lemon Tart', desc: 'Italian crème brûlée-style lemon curd in a buttery shortcrust pastry shell, finished with a torched meringue topping.', price: '₦4,800' },
    { name: 'Tiramisu', desc: 'Layers of mascarpone cream, Savoiardo biscuit soaked in espresso, and a generous dusting of Valrhona cocoa.', price: '₦5,500' },
    { name: 'Italian Milkshake', desc: 'Made-to-order thick shakes: Nutella, strawberry, salted caramel, or vanilla bean — each uniquely indulgent.', price: '₦4,500' },
    { name: 'House Croissant Pudding', desc: 'Bakery croissants soaked in a vanilla custard, baked until golden, served warm with crème anglaise.', price: '₦4,200' },
    { name: 'Panna Cotta', desc: 'Set Italian cream with mango and passion fruit coulis, garnished with toasted coconut and fresh mint.', price: '₦4,500' },
    { name: 'Cheese Board', desc: 'Selection of four artisanal cheeses with house-made crackers, local honey, fig jam, and candied walnuts.', price: '₦8,500' },
  ],
  Drinks: [
    { name: 'Chapman', desc: 'Nigeria\'s most iconic cocktail. Grenadine, Angostura bitters, Fanta, Sprite, cucumber, and fresh citrus over ice.', price: '₦2,800' },
    { name: 'Fresh Juice Selection', desc: 'Daily-pressed: orange, watermelon, pineapple, carrot-ginger, beetroot, or our green detox blend.', price: '₦2,200' },
    { name: 'Cactus Signature Smoothie', desc: 'Mango, pineapple, coconut cream, lime, and a touch of local honey. Tropical, refreshing, unforgettable.', price: '₦2,800' },
    { name: 'Lagoon Cocktail', desc: 'Blue curaçao, coconut rum, pineapple juice, lime, and coconut water — inspired by Lagos waters at dusk.', price: '₦5,500' },
    { name: 'House Wine (Glass)', desc: 'Curated selection of French and South African reds and whites, served at cellar temperature.', price: '₦4,500' },
    { name: 'Bottled Beers', desc: 'Heineken, Star, Trophy, Guinness, and Corona — always cold, always fresh.', price: '₦1,500+' },
    { name: 'Sparkling Water', desc: 'San Pellegrino or Perrier served chilled with a slice of lemon.', price: '₦1,500' },
    { name: 'Espresso & Coffee Bar', desc: 'Espresso, cappuccino, flat white, or Americano — made with single-origin Nigerian and Ethiopian beans.', price: '₦1,800+' },
  ],
};

function useRipple() {
  return (e: React.MouseEvent<HTMLElement>) => {
    const el = e.currentTarget;
    const rect = el.getBoundingClientRect();
    const span = document.createElement('span');
    const size = Math.max(rect.width, rect.height) * 2;
    span.className = 'ripple';
    span.style.cssText = `width:${size}px;height:${size}px;left:${e.clientX - rect.left - size / 2}px;top:${e.clientY - rect.top - size / 2}px;`;
    el.appendChild(span);
    setTimeout(() => span.remove(), 700);
  };
}

export default function MenuPageClient() {
  const [activeTab, setActiveTab] = useState('Breakfast');
  const ripple = useRipple();

  const items = MENU_DATA[activeTab] || [];

  return (
    <>
      {/* Hero */}
      <section className={styles.hero}>
        <div className={styles.heroBg} />
        <div className={styles.heroContent}>
          <nav className={styles.breadcrumb} aria-label="Breadcrumb">
            <Link href="/">Home</Link>
            <span>/</span>
            <span>Menu</span>
          </nav>
          <h1 className={styles.heroHeading}>
            <AnimatedText text="Our" immediate className={styles.heroLine} />
            {' '}
            <AnimatedText text="Menu" immediate delay={120} goldWord="Menu" className={styles.heroLine} />
          </h1>
          <p className={styles.heroSub}>International &middot; Nigerian &middot; Homemade</p>
        </div>
        <WaterRipple height={120} />
      </section>

      {/* Sticky tabs */}
      <MenuTabs activeTab={activeTab} onTabChange={setActiveTab} />

      {/* Menu panel */}
      <section className={styles.menuSection}>
        <div className="container">
          <div className={styles.menuGrid} key={activeTab}>
            {items.map((item, i) => (
              <div
                key={i}
                className={styles.menuItem}
                onMouseEnter={ripple}
              >
                <div className={styles.itemInfo}>
                  <h3 className={styles.itemName}>{item.name}</h3>
                  <p className={styles.itemDesc}>{item.desc}</p>
                </div>
                <span className={styles.itemPrice}>{item.price}</span>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
