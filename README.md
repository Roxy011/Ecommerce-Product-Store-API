React + Vite Product Listing Page (Tailwind CSS) 
This document explains the methodology used to create a responsive product listing page 
using React (Vite) and Tailwind CSS. The project integrates with the FakeStore API to fetch 
product data and display it with search, category filtering, and sorting functionality. 

Step 1: Project Setup 
1. Initialize a Vite + React project: 
npm create vite@latest my-store -- --template react 
cd my-store 
2. Install Tailwind CSS: 
npm install -D tailwindcss postcss autoprefixer 
npx tailwindcss init -p 
3. Configure Tailwind in tailwind.config.js to include paths './index.html' and 
'./src/**/*.{js,jsx,ts,tsx}'. 
4. Add Tailwind directives to index.css: @tailwind base; @tailwind components; @tailwind 
utilities;

Step 2: Fetching Products from FakeStoreAPI 
We use React's useEffect hook to fetch products once when the App component mounts. 
The endpoint 'https://fakestoreapi.com/products' returns an array of product objects. We 
store the products in state using useState, manage loading and error states, and display 
data accordingly. 
Example Code Snippet: 
useEffect(() => { 
fetch('https://fakestoreapi.com/products') 
.then(res => res.json()) 
.then(data => { setProducts(data); setLoading(false); }) 
.catch(err => { setError(err.toString()); setLoading(false); }); 
}, []);

Step 3: Component Structure 
The UI is split into reusable components: - FilterBar: Contains search, category dropdown, and sort dropdown. - ProductCard: Displays image, title, and price. - ProductGrid: Arranges ProductCards in a responsive grid layout. 
Step 4: Filtering, Searching, and Sorting Logic 
Before rendering, products are filtered by search term and category, and sorted by price if 
applicable. The logic is handled in App.jsx using JavaScript array filter() and sort() methods. 

<img width="1388" height="666" alt="Image" src="https://github.com/user-attachments/assets/77e4bddc-f9ef-4178-9e8d-aad4f99084dc" />
<img width="1500" height="748" alt="Image" src="https://github.com/user-attachments/assets/fc4dd474-9f48-4bbb-8f22-c68eb9ab2e68" />
<img width="1437" height="766" alt="Image" src="https://github.com/user-attachments/assets/335e3b22-477d-493e-a681-ad554ae2ef2e" />
<img width="1438" height="761" alt="Image" src="https://github.com/user-attachments/assets/7c6acb03-9125-4be0-8d23-79d2779df2f0" />
<img width="1444" height="766" alt="Image" src="https://github.com/user-attachments/assets/4d3efeda-49fe-491e-9c50-87349504e8a0" />
<img width="1428" height="753" alt="Image" src="https://github.com/user-attachments/assets/67bc2fd8-881d-44d6-aae9-5b01d56f54b2" />


