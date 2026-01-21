
import './App.css'
import ProductCard from './components/productCard'

function App() {
 

  return (
    <>
      <h1>Hello, World!</h1>
      <p>Welcome to my React application.</p>

      <ProductCard name="Apple iPad" description="128GB, Space Gray"  image="https://store.storeimages.cdn-apple.com/1/as-images.apple.com/is/store-card-40-iphone-17-pro-202509?wid=800&hei=1000&fmt=jpeg&qlt=90" /> <br />
      <ProductCard name="Samsung Galaxy Tab" description="256GB, Black"  image="https://image-us.samsung.com/SamsungUS/home/mobile/tablets/galaxy-tab-a9-plus/pim-pf/navy/SDSAC-10110-2-Galaxy-Tab-A9-Plus_Navy_Product-Image-L30-1600x1200.jpg?$product-card-small-jpg$" /><br />

      <ProductCard name="Microsoft Surface" description="512GB, Silver" image="https://cdn-dynmedia-1.microsoft.com/is/image/microsoftcorp/laptop-platinum-landing-right-fy25?fmt=png-alpha&wid=618&hei=348&fit=crop" />


      

    



    </>
  )
}

export default App
