/**
 * Mock data to satisfy the assignment:
 * - mealType: 'STARTER' | 'MAIN COURSE' | 'DESSERT' | 'SIDES'
 * - type: 'VEG' | 'NON_VEG'
 * - includes ingredients for IngredientScreen
 * Feel free to expand with your long Kadhai Paneer list; the UI will adapt.
 */
const DISHES = [
  // STARTERS
  {
    id: 1,
    mealType: 'STARTER',
    type: 'VEG',
    name: 'Paneer Tikka',
    description: 'Marinated paneer cubes grilled with spices.',
    image: null,
    ingredients: [
      { name: 'Paneer', qty: '300 g' },
      { name: 'Yogurt', qty: '1/2 cup' },
      { name: 'Tandoori masala', qty: '1 tbsp' },
      { name: 'Capsicum + Onion', qty: '1 cup (cubed)' },
    ],
  },
  {
    id: 2,
    mealType: 'STARTER',
    type: 'NON_VEG',
    name: 'Chicken Malai Tikka',
    description: 'Creamy, tender chicken skewers.',
    image: null,
    ingredients: [
      { name: 'Chicken', qty: '400 g' },
      { name: 'Cream', qty: '1/4 cup' },
      { name: 'Cheese', qty: '2 tbsp' },
      { name: 'Ginger-garlic paste', qty: '1 tbsp' },
    ],
  },

  // MAIN COURSE (sample based on your Kadhai Paneer series)
  {
    id: 3,
    mealType: 'MAIN COURSE',
    type: 'VEG',
    name: 'Kadhai Paneer 1',
    description: 'Paneer in spicy onion-tomato gravy with capsicum.',
    image: null,
    ingredients: [
      { name: 'Paneer', qty: '250 g' },
      { name: 'Onion', qty: '2 medium' },
      { name: 'Tomato', qty: '2 medium' },
      { name: 'Capsicum', qty: '1 medium' },
      { name: 'Kadhai masala', qty: '1 tbsp' },
    ],
  },
  {
    id: 4,
    mealType: 'MAIN COURSE',
    type: 'VEG',
    name: 'Kadhai Paneer 2',
    description: 'Classic North Indian curry.',
    image: null,
    ingredients: [
      { name: 'Paneer', qty: '250 g' },
      { name: 'Onion', qty: '2' },
      { name: 'Spices', qty: 'to taste' },
    ],
  },
  {
    id: 5,
    mealType: 'MAIN COURSE',
    type: 'NON_VEG',
    name: 'Butter Chicken',
    description: 'Rich buttery tomato gravy with chicken.',
    image: null,
    ingredients: [
      { name: 'Chicken', qty: '500 g' },
      { name: 'Tomato puree', qty: '1 cup' },
      { name: 'Butter', qty: '2 tbsp' },
      { name: 'Cream', qty: '1/4 cup' },
    ],
  },

  // DESSERTS
  {
    id: 6,
    mealType: 'DESSERT',
    type: 'VEG',
    name: 'Gulab Jamun',
    description: 'Soft milk-solid dumplings in rose syrup.',
    image: null,
    ingredients: [
      { name: 'Khoya', qty: '200 g' },
      { name: 'Sugar syrup', qty: '2 cups' },
      { name: 'Rose water', qty: '1 tsp' },
    ],
  },
  {
    id: 7,
    mealType: 'DESSERT',
    type: 'VEG',
    name: 'Rasmalai',
    description: 'Cottage cheese patties soaked in saffron milk.',
    image: null,
    ingredients: [
      { name: 'Chenna', qty: '200 g' },
      { name: 'Milk', qty: '500 ml' },
      { name: 'Saffron', qty: 'a pinch' },
    ],
  },

  // SIDES
  {
    id: 8,
    mealType: 'SIDES',
    type: 'VEG',
    name: 'Butter Naan',
    description: 'Soft leavened bread brushed with butter.',
    image: null,
    ingredients: [
      { name: 'Flour', qty: '2 cups' },
      { name: 'Yeast', qty: '1 tsp' },
      { name: 'Butter', qty: '1 tbsp' },
    ],
  },
  {
    id: 9,
    mealType: 'SIDES',
    type: 'VEG',
    name: 'Jeera Rice',
    description: 'Fragrant cumin tempered basmati rice.',
    image: null,
    ingredients: [
      { name: 'Basmati Rice', qty: '1 cup' },
      { name: 'Cumin', qty: '1 tsp' },
      { name: 'Ghee', qty: '1 tbsp' },
    ],
  },
];

export default DISHES;
