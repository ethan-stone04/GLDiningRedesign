// ============================================================
//  THE LIBRARY — SITE CONTENT
//  Edit text and prices below, save, and re-upload this file.
//  Keep the quotes and commas exactly as they are.
// ============================================================
window.SITE = {
  business: {
	name: "The Library Bar & Grill",
	phone: "(405) 366-7465",
	phoneLink: "+14053667465",
	address: "607 W. Boyd St., Norman, OK 73069",
	email: "TODO@example.com",
	siteUrl: "https://TODO-SITE-URL",
	instagram: "https://www.instagram.com/TODO",
	facebook: "https://www.facebook.com/TODO",
	map: "https://www.google.com/maps/search/?api=1&query=607+W+Boyd+St+Norman+OK+73069",
	established: "1920"
  },
  forms: {
	contact: "https://formspree.io/f/YOUR_CONTACT_FORM_ID",
	jobs: "https://formspree.io/f/YOUR_JOBS_FORM_ID"
  },
  hours: {
	mon: { name: "Monday", open: "11:00", close: "24:00" },
	tue: { name: "Tuesday", open: "11:00", close: "24:00" },
	wed: { name: "Wednesday", open: "11:00", close: "24:00" },
	thu: { name: "Thursday", open: "11:00", close: "24:00" },
	fri: { name: "Friday", open: "11:00", close: "26:00" },
	sat: { name: "Saturday", open: "10:00", close: "26:00" },
	sun: { name: "Sunday", open: "10:00", close: "24:00" }
  },
  happyHour: {
	days: "daily",
	start: "15:00",
	end: "18:00",
	deals: ["$2 off every draft beer", "Half-price pizza with the purchase of a drink. Dine-in only, not available to go."],
	sundayAllDayPizza: true
  },
  slides: [
	{ src: "images/slides/slide-1.jpg", alt: "The Library's patio under string lights" },
	{ src: "images/slides/slide-2.jpg", alt: "Pepperoni pizza fresh from the oven" },
	{ src: "images/slides/slide-3.jpg", alt: "A cozy corner inside The Library Bar & Grill" },
	{ src: "images/slides/slide-4.jpg", alt: "A table set for a relaxed meal" },
	{ src: "images/slides/slide-5.jpg", alt: "A fresh draft beer served at the bar" }
  ],
  patioImage: "images/patio.jpg",
  food: [
	{ category: "Appetizers", note: "", items: [
	  { name: "House Made Salsa", desc: "Served with chips.", price: "$4.95", veg: true },
	  { name: "Made-to-Order Guacamole", desc: "Served with chips & salsa.", price: "$9.95", veg: true },
	  { name: "Spinach Queso Dip", desc: "Served with chips & salsa.", price: "$10.95", veg: true },
	  { name: "Roasted Garlic Hummus", desc: "Served with toast points & carrots.", price: "$8.95", veg: true },
	  { name: "Sourdough Pretzel", desc: "With your choice of IPA mustard, beer cheese, or ranch. One pretzel $5.95 · Two pretzels $10.95", price: "$5.95 / $10.95", veg: true }
	]},
	{ category: "Nachos", note: "Served with pico de gallo & salsa; full / ½ order.", items: [
	  { name: "Cheese Only", desc: "", price: "$9.95 / $5.50", veg: true },
	  { name: "Veggie", desc: "Green pepper, onion, mushrooms, tomatoes & black olives.", price: "$11.95 / $6.95", veg: true },
	  { name: "Chicken", desc: "", price: "$13.95 / $7.95" },
	  { name: "House-Smoked Pulled Pork", desc: "", price: "$12.95 / $7.50" },
	  { name: "Homemade Pot Roast", desc: "", price: "$13.95 / $7.95" }
	]},
	{ category: "Quesadillas", note: "Served with salsa.", items: [
	  { name: "Veggie", desc: "Cheese, green peppers, red onions, black olives, mushrooms & tomatoes.", price: "$10.95", veg: true },
	  { name: "Chicken", desc: "Chicken, cheese, green peppers, red onions & tomatoes.", price: "$12.95" },
	  { name: "House-Smoked Pulled Pork", desc: "Pulled pork, cheese, green peppers, red onions & tomatoes.", price: "$12.95" },
	  { name: "Homemade Pot Roast", desc: "Roast, cheese, green peppers, red onions & tomatoes.", price: "$12.95" }
	]},
	{ category: "Salads & Soups", note: "Dressings: ranch, honey mustard, Italian, balsamic & oil, raspberry vinaigrette.", items: [
	  { name: "Library Salad", desc: "Greens, cheese, tomatoes & mushrooms. Add blackened chicken +$4.", price: "$10.95", veg: true },
	  { name: "Dinner Salad", desc: "Greens, cheese, tomatoes & mushrooms.", price: "$5.95", veg: true },
	  { name: "Pot Roast in a Bread Bowl", desc: "Chunks of roast, gravy, green beans, corn & carrots in a baked sourdough bowl.", price: "$11.95" },
	  { name: "Soup in a Bread Bowl", desc: "Ask your server what we have today.", price: "$10.95" }
	]},
	{ category: "Burgers & Sammies", note: "All come with a pickle spear, potato chips & the appropriate fixins.", items: [
	  { name: "Short Rib Grilled Cheese", desc: "Monterey Jack, cheddar, caramelized onion & arugula.", price: "$13.95" },
	  { name: "Parmesan Buttered Grilled Cheese", desc: "Monterey Jack & cheddar.", price: "$10.95", veg: true },
	  { name: "Mushroom Grilled Cheese", desc: "Wild mushroom & arugula.", price: "$11.95", veg: true },
	  { name: "Library Cheeseburger", desc: "Angus beef, cheddar & all the proper veggies.", price: "$11.95" },
	  { name: "The Onion Cheeseburger", desc: "Angus beef, American cheese & caramelized onion.", price: "$11.95" },
	  { name: "Mushroom Swiss Burger", desc: "\"The Swiss deserve no credit for this one.\"", price: "$12.95" },
	  { name: "Pot Roast Sliders", desc: "Topped with truffle-oil mashed new potatoes & onion tanglers. Does not come with chips or pickle.", price: "$12.95" },
	  { name: "House-Smoked Pulled Pork Sandwich", desc: "Topped with slaw, pickled red onion & BBQ sauce.", price: "$10.95" }
	]},
	{ category: "Pizzas", note: "10\" pizzas with the freshest ingredients on a hand-rolled dough seasoned with olive oil, fresh herbs & cornmeal. Half price during happy hour with a drink and all day Sunday, dine-in only.", items: [
	  { name: "Four Cheese", desc: "Blended romano, parmesan, mozzarella & provolone.", price: "$11.95", veg: true, pizza: true },
	  { name: "Tomato, Basil & Garlic", desc: "Ripe red tomatoes over fresh-cut basil & house-roasted garlic.", price: "$11.95", veg: true, pizza: true },
	  { name: "Veggie Pie", desc: "Black olives, red onions, mushrooms, tomatoes & green peppers.", price: "$11.95", veg: true, pizza: true },
	  { name: "Pepperoni", desc: "Generous amounts of thinly sliced, spicy pepperoni.", price: "$12.95", pizza: true },
	  { name: "Italian Sausage", desc: "A hearty helping of chunky, crumbled sausage.", price: "$12.95", pizza: true },
	  { name: "Combo Pizza", desc: "The Veggie Pie plus Italian sausage & pepperoni.", price: "$13.95", pizza: true },
	  { name: "BBQ Chicken", desc: "A tangy blend of chicken, bacon, cilantro & BBQ sauce.", price: "$13.95", pizza: true },
	  { name: "Chicken Alfredo", desc: "Blackened chicken, mushrooms & a very creamy alfredo sauce.", price: "$13.95", pizza: true }
	]},
	{ category: "Sweets", note: "", items: [
	  { name: "La Baguette's Chocolate Delight", desc: "À la mode.", price: "$6.95" },
	  { name: "Salted Caramel Pretzel", desc: "Chocolate or hot caramel sauce.", price: "$5.95" },
	  { name: "Eli's New York Style Cheesecake", desc: "Strawberry sauce.", price: "$5.95" }
	]}
  ],
  drinks: [
	{ category: "Draft", note: "Happy hour every day, 3–6 PM: all drafts $2 off the printed price.", items: [
	  { name: "Light — Anthem Pollinator Pilsner", desc: "", price: "$5.50" }, { name: "Light — Michelob Ultra", desc: "", price: "$4" }, { name: "Light — Pabst Blue Ribbon", desc: "", price: "$4" }, { name: "Light — Boulevard Tank 7 (10 oz)", desc: "", price: "$6" }, { name: "Light — Stella Artois", desc: "", price: "$6" }, { name: "Light — Blue Moon", desc: "", price: "$5.50" }, { name: "Light — Boulevard Wheat", desc: "", price: "$5.50" }, { name: "Light — Anthem Golden One", desc: "", price: "$5.50" }, { name: "Light — Cowboy Cold", desc: "", price: "$5.50" }, { name: "Light — Stonecloud Neon Sunshine", desc: "", price: "$7" }, { name: "Light — Pacifico", desc: "", price: "$5.50" }, { name: "Light — Yuengling", desc: "", price: "$5.50" }, { name: "Light — Corona Premier", desc: "", price: "$5.50" },
	  { name: "Pale — Founders All Day IPA", desc: "", price: "$6" }, { name: "Pale — COOP F5 IPA", desc: "", price: "$7" }, { name: "Pale — Sierra Nevada Pale Ale", desc: "", price: "$7" }, { name: "Pale — Roughtail ERWO", desc: "", price: "$7" }, { name: "Pale — Stonecloud Astrodog IPA", desc: "", price: "$7" }, { name: "Pale — Skydance Fancy Dance IPA", desc: "", price: "$7" },
	  { name: "Amber — COOP DNR (10 oz)", desc: "", price: "$8" }, { name: "Amber — Shiner Bock", desc: "", price: "$6" }, { name: "Amber — Abita Amber", desc: "", price: "$8" }, { name: "Amber — Skydance NDN Amber", desc: "", price: "$6" }, { name: "Amber — Big Sky Moose Drool", desc: "", price: "$5.50" },
	  { name: "Dark — Left Hand Milk Stout (10 oz)", desc: "", price: "$7" }, { name: "Dark — Guinness", desc: "", price: "$7" }, { name: "Dark — Prairie Bomb (10 oz)", desc: "", price: "$8" },
	  { name: "Rotators — Prairie Brewing Rotator", desc: "", price: "MKT" }, { name: "Rotators — 405 Brewing Rotator", desc: "", price: "MKT" }, { name: "Rotators — Random Rotator", desc: "", price: "MKT" },
	  { name: "Fruit — Lindeman's Framboise (10 oz)", desc: "", price: "$11" }, { name: "Fruit — Anthem Super Fancy", desc: "", price: "$6" }, { name: "Fruit — Prairie Rainbow Sherbet", desc: "", price: "$6" }, { name: "Fruit — Angry Orchard", desc: "", price: "$5.50" }
	]},
	{ category: "Bottles & Cans", note: "", items: [
	  { name: "Miller Lite", desc: "", price: "$4" }, { name: "Coors Light", desc: "", price: "$4" }, { name: "Dos Equis", desc: "", price: "$5" }, { name: "COOP Schooner", desc: "", price: "$6" }, { name: "Fat Tire", desc: "", price: "$5" }, { name: "Red Stripe", desc: "", price: "$5" }, { name: "Negra Modelo", desc: "", price: "$5" }, { name: "Dogfish Head SeaQuench", desc: "", price: "$6" }, { name: "Austin Pineapple", desc: "", price: "$6" }, { name: "NÜTRL Seltzer", desc: "", price: "$6" }, { name: "Estrella Damm Daura (gluten free)", desc: "", price: "$5" }
	]},
	{ category: "MIO Beer Flights", note: "Made in Oklahoma Beer Flights — pick any 4; price varies slightly.", items: [
	  { name: "Choose any four", desc: "Anthem Golden One · Stonecloud Neon Sunshine · COOP DNR · Anthem Super Fancy · Prairie Rainbow Sherbet · COOP F5 IPA · Roughtail ERWO · Stonecloud Astrodog IPA · Skydance Fancy Dance IPA · Anthem Pollinator Pilsner · Prairie Bomb · Prairie Brewing Rotator · 405 Brewing Rotator", price: "Varies" }
	]},
	{ category: "Wine", note: "", items: [
	  { name: "White — Kendall Jackson Chardonnay", desc: "Glass / bottle", price: "$11 / $42" }, { name: "White — Riff Pinot Grigio", desc: "Glass / bottle", price: "$9.50 / $36" }, { name: "White — Atlantique Sauvignon Blanc", desc: "Glass / bottle", price: "$8.50 / $33" }, { name: "White — Wente Riesling", desc: "Glass / bottle", price: "$9 / $34" }, { name: "White — And Why Am I Mr. Pink Rosé", desc: "Glass / bottle", price: "— / $41" }, { name: "White — Brut Opera Prima", desc: "Glass / bottle", price: "$4 / $17" },
	  { name: "Red — Pullus Halozan Red Wine", desc: "Glass / bottle", price: "$9 / $34" }, { name: "Red — Bodini Malbec", desc: "Glass / bottle", price: "$7 / $26" }, { name: "Red — Pavette Pinot Noir", desc: "Glass / bottle", price: "— / $33" }, { name: "Red — Colores Del Sol Malbec", desc: "Glass / bottle", price: "— / $30" }, { name: "Red — Ultraviolet Cabernet Sauvignon", desc: "Glass / bottle", price: "$8 / $31" }, { name: "Red — Carnivor Zinfandel", desc: "Glass / bottle", price: "$7 / $27" },
	  { name: "Canned — The Pinot Project Rosé", desc: "2 glasses", price: "$12/can" }, { name: "Canned — The Pinot Project Pinot Noir", desc: "2 glasses", price: "$12/can" },
	  { name: "House — (Angeline) Chardonnay", desc: "", price: "$7/glass" }, { name: "House — Cabernet Sauvignon", desc: "", price: "$7/glass" }
	]}
  ]
};
